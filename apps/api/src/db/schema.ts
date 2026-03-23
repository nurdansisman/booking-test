import { pgTable, serial, timestamp, date, varchar } from 'drizzle-orm/pg-core';

export const bookings = pgTable('bookings', {
  id: serial('id').primaryKey(),
  userId: varchar('user_id', { length: 255 }).notNull(),
  date: date('date').notNull(), 
  timeSlot: varchar('time_slot', { length: 50 }).notNull(), 
  createdAt: timestamp('created_at').defaultNow().notNull(),
});