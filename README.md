npm init -y

npm install -D typescript @types/node tsx
npx tsc --init

npm install drizzle-orm postgres
npm install -D drizzle-kit

npm run db:generate
npm run db:migrate

docker-compose exec postgres psql -U pinolo -d pinolo -c "\dt"

curl -X POST http://localhost:3000/notes \
  -H "Content-Type: application/json" \
  -d '{"title": "prima nota", "content": "ciao pinolo"}'

curl http://localhost:3000/notes

curl http://localhost:3000/notes/280e89aa-08dd-4f9a-8e53-8c32de6ec961

curl -X PATCH http://localhost:3000/notes/280e89aa-08dd-4f9a-8e53-8c32de6ec961 \
  -H "Content-Type: application/json" \
  -d '{"title": "titolo aggiornato"}'

curl -X DELETE http://localhost:3000/notes/280e89aa-08dd-4f9a-8e53-8c32de6ec961

docker-compose exec postgres psql -U myuser -d mydb -c "INSERT INTO telegram_users (chat_id, username) VALUES (mychatid, 'myusername');"

npx tsx --env-file=.env src/scripts/bot-info.ts