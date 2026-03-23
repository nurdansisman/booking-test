import { Injectable, ConflictException } from '@nestjs/common';
import { db } from '../db';
import { bookings } from '../db/schema';
import { eq, and } from 'drizzle-orm';

@Injectable()
export class BookingsService {
 
  private readonly ALL_SLOTS = [
  '09:00 am', '10:00 AM', '11:00 AM', 
  '12:00 PM', '01:00 PM', '02:00 PM', 
  '03:00 PM', '04:00 PM'
];

  // A. FUNCTION TO DISPLAY AVAILABLE TIMES
  async getAvailableSessions(date: string) {
   
    const bookedSessions = await db
      .select()
      .from(bookings)
      .where(eq(bookings.date, date));

    
    const bookedTimeSlots = bookedSessions.map(b => b.timeSlot);

    
    const availableSlots = this.ALL_SLOTS.filter(
      slot => !bookedTimeSlots.includes(slot)
    );

    return {
      date,
      availableSlots, // Sadece boş saatleri geri döndürüyoruz
    };
  }

  // B. RESERVATION FUNCTION (Prevents Double Bookings)
  async bookSession(userId: string, date: string, timeSlot: string) {
   
    const existingBooking = await db
      .select()
      .from(bookings)
      .where(
        and(
          eq(bookings.date, date),
          eq(bookings.timeSlot, timeSlot)
        )
      );

    
    if (existingBooking.length > 0) {
     throw new ConflictException('This time slot is already booked! Double booking is not allowed.');
    }

    
    const newBooking = await db
      .insert(bookings)
      .values({
        userId,
        date,
        timeSlot,
      })
      .returning();

    return {
      message: 'Reservation successfully created!',
      booking: newBooking[0],
    };
  }
}