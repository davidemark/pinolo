import { Telegraf } from 'telegraf'
import { env } from '../../common/config/env.ts'
import { telegramAuthService } from './telegram.service.ts'
import { aiService } from '../ai/ai.service.ts'

export const bot = new Telegraf(env.TELEGRAM_BOT_TOKEN)

let botName = 'MyBot' // fallback temporaneo nel caso in cui la chiamata a getMe() fallisca

bot.telegram.getMe().then((me) => {
  botName = me.first_name
})

bot.start(async (ctx) => {
  const chatId = ctx.chat.id

  const authorized = await telegramAuthService.isAuthorized(chatId)
  if (!authorized) {
    ctx.reply('Non sei autorizzato a usare questo bot.')
    return
  }

  ctx.reply(`Ciao, sono ${botName}. Pronto ad aiutarti.`)
})

bot.on('text', async (ctx) => {
  const chatId = ctx.chat.id

  const authorized = await telegramAuthService.isAuthorized(chatId)
  if (!authorized) return

  const reply = await aiService.handleMessage(ctx.message.text)
  ctx.reply(reply)
})	

bot.launch()