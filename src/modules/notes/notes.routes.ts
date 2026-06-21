import type { FastifyInstance } from 'fastify'
import { notesService } from './notes.service.ts'
import { createNoteSchema, updateNoteSchema } from './notes.dto.ts'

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
    const result = createNoteSchema.safeParse(request.body)
    if (!result.success) {
      return reply.status(400).send({ message: 'Invalid body', errors: result.error.flatten() })
    }
    const note = await notesService.create(result.data)
    return reply.status(201).send(note)
  })

  app.patch('/notes/:id', async (request, reply) => {
    const { id } = request.params as { id: string }
    const result = updateNoteSchema.safeParse(request.body)
    if (!result.success) {
      return reply.status(400).send({ message: 'Invalid body', errors: result.error.flatten() })
    }
    const note = await notesService.update(id, result.data)
    if (!note) return reply.status(404).send({ message: 'Note not found' })
    return note
  })

  app.delete('/notes/:id', async (request, reply) => {
    const { id } = request.params as { id: string }
    const note = await notesService.remove(id)
    if (!note) return reply.status(404).send({ message: 'Note not found' })
    return reply.status(204).send()
  })
}