# Pinolo

A personal Telegram assistant with a REST API backend. Message it in natural language and it turns your request into structured actions — starting with note-taking, built to grow into more tools over time.

## How it works

- A [Telegraf](https://telegraf.js.org/) bot listens for messages from an allow-listed set of Telegram users (checked against a `telegram_users` table before anything else runs).
- Each message is handed to a local LLM via [Ollama](https://ollama.com/), using tool-calling: the model decides whether the message maps to an action (e.g. "create a note called X with Y") and, if so, which tool to call and with what arguments.
- Tool calls are executed against the same service layer that powers the REST API, so the bot and the HTTP API share one source of truth.
- A [Fastify](https://fastify.dev/) server exposes a plain REST API (`/notes`) for the same data, independent of Telegram.

## Stack

- **Runtime:** Node.js, TypeScript
- **HTTP:** Fastify
- **Bot:** Telegraf (Telegram Bot API)
- **AI:** Ollama (local LLM, tool-calling)
- **Database:** PostgreSQL via Drizzle ORM
- **Validation:** Zod
- **Dev tooling:** tsx (dev watch), drizzle-kit (migrations)

## Getting started

```bash
npm install

# copy and fill in DATABASE_URL, TELEGRAM_BOT_TOKEN, AI_MODEL, PORT
cp .env.example .env

# start Postgres (see docker-compose.yml)
docker compose up -d

# generate and run migrations
npm run db:generate
npm run db:migrate

# start the API + bot in watch mode
npm run dev
```

## REST API

```bash
# create a note
curl -X POST http://localhost:3000/notes \
  -H "Content-Type: application/json" \
  -d '{"title": "prima nota", "content": "ciao pinolo"}'

# list notes
curl http://localhost:3000/notes

# get one
curl http://localhost:3000/notes/<id>

# update
curl -X PATCH http://localhost:3000/notes/<id> \
  -H "Content-Type: application/json" \
  -d '{"title": "titolo aggiornato"}'

# delete
curl -X DELETE http://localhost:3000/notes/<id>
```

## Telegram bot

Authorized chat IDs live in the `telegram_users` table:

```bash
docker compose exec postgres psql -U myuser -d mydb -c \
  "INSERT INTO telegram_users (chat_id, username) VALUES (mychatid, 'myusername');"
```

Check the bot's identity:

```bash
npx tsx --env-file=.env src/scripts/bot-info.ts
```
