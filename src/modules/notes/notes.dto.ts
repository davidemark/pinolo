import { z } from 'zod'

export const createNoteSchema = z.object({
  title: z.string().min(1).max(255),
  content: z.string().default(''),
})

export const updateNoteSchema = z.object({
  title: z.string().min(1).max(255).optional(),
  content: z.string().optional(),
  archived: z.boolean().optional(),
})

export type CreateNoteInput = z.infer<typeof createNoteSchema>
export type UpdateNoteInput = z.infer<typeof updateNoteSchema>