import app from './app.ts'
import { env } from './common/config/env.ts'
import './modules/telegram/telegram.bot.ts'

const start = async () => {
  try {
    await app.listen({ port: env.PORT, host: '0.0.0.0' })
  } catch (err) {
    app.log.error(err)
    process.exit(1)
  }
}

start()