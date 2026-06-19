import type { FastifyInstance } from 'fastify'
import { notesService } from './notes.service.ts'

export async function notesRoutes(app: FastifyInstance) {
  app.get('/notes', async () => {
    return notesService.findAll()
  })

  app.get('/notes/:id', async (request, reply) => {
    const { id } = request.params as { id: string }
    const note = await notesService.findOne(id)
    if (!note) return reply.status(404).send({ message: 'Note not found' })
    return note
  })

  app.post('/notes', async (request, reply) => {
    const note = await notesService.create(request.body as any)
    return reply.status(201).send(note)
  })

  app.patch('/notes/:id', async (request, reply) => {
    const { id } = request.params as { id: string }
    const note = await notesService.update(id, request.body as any)
    if (!note) return reply.status(404).send({ message: 'Note not found' })
    return note
  })

  app.delete('/notes/:id', async (request, reply) => {
    const { id } = request.params as { id: string }
    const note = await notesService.remove(id)
    if (!note) return reply.status(404).send({ message: 'Note not found' })
    return reply.status(200).send({ message: 'Note deleted' })
  })
}