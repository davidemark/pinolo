import { db } from '../../common/db/index.ts'
import { notes } from './notes.schema.ts'
import { eq } from 'drizzle-orm'
import type { NewNote } from './notes.schema.ts'

export const notesService = {
  findAll: async () => {
    return db.select().from(notes)
  },

  findOne: async (id: string) => {
    const [note] = await db.select().from(notes).where(eq(notes.id, id))
    return note ?? null
  },

  create: async (data: NewNote) => {
    const [note] = await db.insert(notes).values(data).returning()
    return note
  },

  update: async (id: string, data: Partial<NewNote>) => {
    const [note] = await db.update(notes).set(data).where(eq(notes.id, id)).returning()
    return note ?? null
  },

  remove: async (id: string) => {
    const [note] = await db.delete(notes).where(eq(notes.id, id)).returning()
    return note ?? null
  },
}