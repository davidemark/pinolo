import { pgTable, uuid, bigint, text, timestamp, boolean } from 'drizzle-orm/pg-core'

export const telegramUsers = pgTable('telegram_users', {
  id: uuid('id').primaryKey().defaultRandom(),
  chatId: bigint('chat_id', { mode: 'number' }).notNull().unique(),
  username: text('username'),
  isActive: boolean('is_active').notNull().default(true),
  createdAt: timestamp('created_at').notNull().defaultNow(),
})

export type TelegramUser = typeof telegramUsers.$inferSelect
export type NewTelegramUser = typeof telegramUsers.$inferInsert