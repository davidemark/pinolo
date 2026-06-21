import ollama from 'ollama'
import { env } from '../common/config/env.ts'

const tools = [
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

async function main() {
  const response = await ollama.chat({
    model: env.AI_MODEL,
    messages: [
      { role: 'user', content: 'Crea una nota con titolo "spesa" e contenuto "latte, pane, uova"' },
    ],
    tools,
    think: true,
  })

  console.log(JSON.stringify(response.message, null, 2))
}

main()