# Pinolo

A personal Telegram assistant. You write to it in natural language, and it turns the message into an action. The language model runs locally through [Ollama](https://ollama.com/), so the messages are processed on your own machine.

**Status:** early development. There is one action so far (creating a note). The project is a testbed for the stack and for comparing local and cloud models; no comparison results are published here yet.

## Why it exists

It was built to learn TypeScript properly and to compare local models with cloud models on three points: cost, privacy and how well each one handles tool-calling for tasks of different complexity.

## How it works

- A [Telegraf](https://telegraf.js.org/) bot answers only the chats listed in the `telegram_users` table, checked before anything else runs.
- Each message goes to a local model through Ollama, together with the list of available tools. If the model calls a tool, the app runs it with the arguments the model chose. Today the only tool is `create_note`.
- The tool runs through the same notes service that the REST API uses, so the bot and the API share one data layer.
- A [Fastify](https://fastify.dev/) server exposes a plain REST API (`/notes`) for the same data, independent of Telegram.

## Stack

- **Runtime:** Node.js, TypeScript (ES modules, run with `tsx`)
- **HTTP:** Fastify
- **Bot:** Telegraf (Telegram Bot API)
- **AI:** Ollama client, local models with tool-calling
- **Database:** PostgreSQL with Drizzle ORM
- **Validation:** Zod for the environment variables and the request bodies

## Architecture

- `src/main.ts` starts the HTTP server and loads the bot.
- `src/modules/notes/` holds the routes, the service and the schema of the notes. This is where note logic lives.
- `src/modules/ai/` sends the message and the tool list to Ollama, then runs the tool the model chose.
- `src/modules/telegram/` holds the bot and the check against the `telegram_users` table.
- `src/common/` holds the environment validation and the database client.

## Getting started

You need Node.js, Docker (for PostgreSQL) and [Ollama](https://ollama.com/) with the model you want to use.

```bash
npm install

# copy .env.example to .env and fill in the values
cp .env.example .env

# start PostgreSQL
docker compose up -d

# generate and run the migrations
npm run db:generate
npm run db:migrate

# start the API and the bot in watch mode
npm run dev
```

`.env` needs `DATABASE_URL`, `TELEGRAM_BOT_TOKEN` and `AI_MODEL` (the name of the Ollama model, which must already be pulled). `PORT` defaults to 3000.

To let a Telegram chat use the bot, add its chat ID to the table:

```bash
docker compose exec postgres psql -U myuser -d mydb -c \
  "INSERT INTO telegram_users (chat_id, username) VALUES (<chat_id>, '<username>');"
```

To check which bot the token belongs to:

```bash
npx tsx --env-file=.env src/scripts/bot-info.ts
```

## REST API

```bash
# create a note
curl -X POST http://localhost:3000/notes \
  -H "Content-Type: application/json" \
  -d '{"title": "first note", "content": "hello pinolo"}'

# list notes
curl http://localhost:3000/notes

# get one
curl http://localhost:3000/notes/<id>

# update
curl -X PATCH http://localhost:3000/notes/<id> \
  -H "Content-Type: application/json" \
  -d '{"title": "updated title"}'

# delete
curl -X DELETE http://localhost:3000/notes/<id>
```

A `GET /health` endpoint returns `{"status": "ok"}`.

## Limits

- **The REST API has no authentication**, and it listens on all interfaces. Run it only on a trusted network.
- Only the first tool call of a model reply is executed.
- There is no conversation memory: each message is handled on its own.
- Tool arguments coming from the model are not validated yet.
- There are no automated tests. `src/scripts/test-tool-calling.ts` sends one request to check how the model answers.
- Answer quality depends on the model you run locally.

## License

Released under the MIT License. See the LICENSE file.
