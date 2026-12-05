# Installing Abugent for OpenCode

## Prerequisites

- [OpenCode.ai](https://opencode.ai) installed

## Installation

OpenCode V2 requires version 2.0.4 or later.

## Install (OpenCode)

Add to `opencode.json`, then restart OpenCode.

V1:

```json
{ "plugin": ["abugent@git+https://github.com/kalgo4444/abugent.git"] }
```

V2 (2.0.4+):

```json
{ "plugins": ["abugent@git+https://github.com/kalgo4444/abugent.git"] }
```

Verify: `use skill tool to list skills`. The plugin also registers the MCP servers from `.mcp.json`; servers with the same name in your config take precedence. Check with `opencode mcp list`.

For a local V2 installation, configure the repository directory containing
`index.js`. OpenCode 2.0.4 and 2.0.7 reject a configured direct JavaScript-file
path. Discovered plugin symlinks remain supported.

Restart OpenCode. V2 uses the `opencode` command; `opencode2` may be available
as an alias. The plugin installs through OpenCode's plugin manager and
registers all skills.

Verify by asking: "Tell me about your superpowers"

OpenCode uses its own plugin install. If you also use Claude Code, Codex, or
another harness, install Superpowers separately for each one.