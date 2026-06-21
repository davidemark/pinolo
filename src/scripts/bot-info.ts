import { Telegraf } from 'telegraf'
import { env } from '../common/config/env.ts'

const bot = new Telegraf(env.TELEGRAM_BOT_TOKEN)

const me = await bot.telegram.getMe()
console.log(me)