import ollama from 'ollama'
import { aiTools, toolExecutors } from './ai.tools.ts'
import { env } from '../../common/config/env.ts'

export const aiService = {
  handleMessage: async (userMessage: string): Promise<string> => {
    const response = await ollama.chat({
      model: env.AI_MODEL,
      messages: [{ role: 'user', content: userMessage }],
      tools: aiTools,
      think: true,
    })

    const toolCall = response.message.tool_calls?.[0]

    if (!toolCall) {
      return response.message.content || 'Non ho capito cosa fare.'
    }

    const executor = toolExecutors[toolCall.function.name]
    if (!executor) {
      return `Non so come eseguire "${toolCall.function.name}".`
    }

    const result = await executor(toolCall.function.arguments)
    return `Fatto. Ho creato: ${JSON.stringify(result)}`
  },
}