import { notesService } from '../notes/notes.service.ts'

export const aiTools = [
  {
    type: 'function' as const,
    function: {
      name: 'create_note',
      description: 'Create a note with a title and content',
      parameters: {
        type: 'object',
        required: ['title', 'content'],
        properties: {
          title: { type: 'string', description: 'The note title' },
          content: { type: 'string', description: 'The note content' },
        },
      },
    },
  },
]

// Mappa nome tool -> funzione reale da eseguire
export const toolExecutors: Record<string, (args: any) => Promise<unknown>> = {
  create_note: async (args: { title: string; content: string }) => {
    return notesService.create(args)
  },
}