import { z } from 'zod'

const envSchema = z.object({
  DATABASE_URL: z.string().min(1),
  PORT: z.coerce.number().default(3000),
  TELEGRAM_BOT_TOKEN: z.string().min(1),
  AI_MODEL: z.string().min(1)
})

export const env = envSchema.parse(process.env)