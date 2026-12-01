# abugent

A small Claude Code plugin with four everyday skills and five MCP servers.

## Skills

| Skill | What it does |
| --- | --- |
| `diagram-maker` | Draws SVG/HTML or Excalidraw diagrams. |
| `geradot` | Reviews important decisions with Herodotus's two-state method. |
| `markitdown` | Converts documents to clean Markdown. |
| `security-audit` | Finds and reports security vulnerabilities in code. |

Claude picks the right skill automatically from your request.

## MCP servers

| Server | What it does |
| --- | --- |
| `playwright` | Controls a browser for automation and testing. |
| `context7` | Fetches up-to-date library documentation. |
| `chrome-devtools` | Debugs pages and checks performance in Chrome. |
| `shadcn` | Searches and adds shadcn/ui components. |
| `next-devtools` | Inspects and debugs Next.js apps. |

They run via `npx`, so Node.js is required.

## Install

```
/plugin install abugent --marketplace kalgo4444/abugent
```

## License

MIT
