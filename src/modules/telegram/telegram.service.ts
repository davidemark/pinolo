import { eq } from 'drizzle-orm'
import { db } from '../../common/db/index.ts'
import { telegramUsers } from './telegram.schema.ts'

export const telegramAuthService = {
  isAuthorized: async (chatId: number) => {
    const [user] = await db
      .select()
      .from(telegramUsers)
      .where(eq(telegramUsers.chatId, chatId))

    return user?.isActive ?? false
  },
}