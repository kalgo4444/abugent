# Abugent: Stack

Bitta foydalanuvchi uchun, o'z serverida ishlaydigan AI agent. Bitta TypeScript repo, minimal paketlar.

## Stack

| Qism | Tool |
|---|---|
| Runtime | Node.js 24 LTS, TypeScript |
| Web va API | Next.js (App Router) |
| UI | **shadcn/ui** (barcha UI komponentlar), Tailwind CSS |
| Chat | `@ai-sdk/react`, Streamdown |
| Mavzu | `next-themes` |
| Agent | AI SDK 7 (`ai`) |
| Provayderlar | `@ai-sdk/openai`, `@ai-sdk/anthropic`, `@ai-sdk/google`, `@ai-sdk/openai-compatible` |
| MCP | `@ai-sdk/mcp` 2 (HTTP, stdio) |
| Baza | SQLite (WAL), Drizzle ORM, `better-sqlite3` |
| Telegram | grammY (long polling) |
| Cron | Croner |
| Validatsiya | Zod 4 |
| Auth va shifrlash | `node:crypto` (scrypt, AES-256-GCM), cookie sessiya |
| Fayllar | Lokal Docker volume |
| Deploy | Docker Compose, Caddy |

## Arxitektura

Bitta Docker image, ikkita jarayon:

- `web`: Next.js (UI va API) FSD file structure
- `worker`: Telegram bot va cron