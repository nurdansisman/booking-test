import { z } from 'zod';

export const bookingSchema = z.object({
  // Ensures userId is not an empty string
  userId: z.string().min(1, "User ID is required"),

  // Validates date format as YYYY-MM-DD (e.g., 2026-03-25)
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Invalid date format (Expected YYYY-MM-DD)"),

  // Validates time slot format to match Figma (e.g., "09:00 am" or "10:00 AM")
  // This regex allows: 2 digits, colon, 2 digits, space, and AM/PM (case insensitive)
  timeSlot: z.string().regex(/^\d{2}:\d{2}\s?(am|pm|AM|PM)$/, "Invalid time format (Expected HH:MM AM/PM)"),
});