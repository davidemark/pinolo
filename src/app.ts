import Fastify from 'fastify'
import { notesRoutes } from './modules/notes/notes.routes.ts'

const app = Fastify({ logger: true })

app.get('/health', async () => {
  return { status: 'ok' }
})

app.register(notesRoutes)

export default app