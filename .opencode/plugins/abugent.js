/**
 * abugent plugin for OpenCode (V1 and V2). Registers ./skills; no dependencies.
 */
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const skillsDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../skills')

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

// V1: add the skills dir to config.skills.paths.
export const AbugentPlugin = async () => ({
  config: async (config) => {
    if (Array.isArray(config.skills)) return // V2 is handled by setup()
    config.skills = config.skills || {}
    config.skills.paths = config.skills.paths || []
    if (!config.skills.paths.includes(skillsDir)) config.skills.paths.push(skillsDir)
  },
})

// V2: register each skills/<name>/SKILL.md through ctx.skill.transform.
async function setup(ctx) {
  if (!ctx?.skill || typeof ctx.skill.transform !== 'function') return // V1 ctx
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
