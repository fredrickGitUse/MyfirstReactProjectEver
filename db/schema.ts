import { pgTable, text, timestamp, uuid } from 'drizzle-orm/pg-core'

export const userStatusValues = ['active', 'inactive', 'invited', 'suspended'] as const
export const userRoleValues = ['superadmin', 'admin', 'manager', 'cashier'] as const

export const users = pgTable('users', {
  id: uuid().primaryKey().defaultRandom(),
  firstName: text('first_name').notNull(),
  lastName: text('last_name').notNull(),
  username: text().notNull().unique(),
  email: text().notNull().unique(),
  phoneNumber: text('phone_number').notNull(),
  status: text().notNull().default('active'),
  role: text().notNull().default('cashier'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
})
