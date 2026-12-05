/**
 * abugent plugin for OpenCode (V1 and V2). Registers ./skills and the .mcp.json servers; no dependencies.
 */
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..')
const skillsDir = path.join(rootDir, 'skills')

// Converts .mcp.json (Claude Code format) to OpenCode [name, server] entries.
const readMcpServers = () => {
  try {
    const { mcpServers } = JSON.parse(fs.readFileSync(path.join(rootDir, '.mcp.json'), 'utf8'))
    return Object.entries(mcpServers).map(([name, { command, args = [] }]) => [
      name,
      { type: 'local', command: [command, ...args] },
    ])
  } catch (err) {
    console.error('[abugent] cannot read .mcp.json, skipping MCP servers:', err)
    return []
  }
}

// Minimal frontmatter parser: handles `key: value` and indented continuation lines.
const parseSkill = (text) => {
  const match = text.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/)
  if (!match) return { frontmatter: {}, content: text }
  const frontmatter = {}
  let lastKey = null
  for (const raw of match[1].split('\n')) {
    const line = raw.replace(/\r$/, '')
    const idx = line.indexOf(':')
    if (idx > 0 && !/^\s/.test(line)) {
      lastKey = line.slice(0, idx).trim()
      const value = line.slice(idx + 1).trim()
      frontmatter[lastKey] = /^(>[+-]?|\|[+-]?)$/.test(value) ? '' : value
    } else if (lastKey && line.trim()) {
      frontmatter[lastKey] = `${frontmatter[lastKey]} ${line.trim()}`.trim()
    }
  }
  for (const key of Object.keys(frontmatter)) {
    frontmatter[key] = frontmatter[key].replace(/^(["'])([\s\S]*)\1$/, '$2')
  }
  return { frontmatter, content: match[2] }
}

// V1: add the skills dir and MCP servers to the config. User-defined servers win.
export const AbugentPlugin = async () => ({
  config: async (config) => {
    if (Array.isArray(config.skills)) return // V2 is handled by setup()
    config.skills = config.skills || {}
    config.skills.paths = config.skills.paths || []
    if (!config.skills.paths.includes(skillsDir)) config.skills.paths.push(skillsDir)
    config.mcp = config.mcp || {}
    for (const [name, server] of readMcpServers()) config.mcp[name] ??= server
  },
})

// V2: add MCP servers through ctx.mcp.transform. User-defined servers win.
async function registerMcpServers(ctx) {
  if (typeof ctx.mcp?.transform !== 'function') return
  const servers = readMcpServers()
  await ctx.mcp.transform((editor) => {
    for (const [name, server] of servers) {
      if (!editor.get(name)) editor.set(name, server)
    }
  })
}

// V2: register each skills/<name>/SKILL.md through ctx.skill.transform.
async function setup(ctx) {
  if (!ctx?.skill || typeof ctx.skill.transform !== 'function') return // V1 ctx
  await registerMcpServers(ctx)
  const skills = []
  for (const entry of fs.readdirSync(skillsDir, { withFileTypes: true })) {
    if (!entry.isDirectory() || entry.name.startsWith('.')) continue
    const skillPath = path.join(skillsDir, entry.name, 'SKILL.md')
    if (!fs.existsSync(skillPath)) continue
    const { frontmatter, content } = parseSkill(fs.readFileSync(skillPath, 'utf8'))
    skills.push({
      id: entry.name,
      name: frontmatter.name || entry.name,
      ...(frontmatter.description ? { description: frontmatter.description } : {}),
      path: skillPath,
      content,
    })
  }
  await ctx.skill.transform((draft) => {
    for (const skill of skills) {
      try {
        draft.add(skill)
      } catch (err) {
        console.error(`[abugent] skill "${skill.id}" rejected, skipping:`, err)
      }
    }
  })
}

export default { id: 'abugent', server: AbugentPlugin, setup }
