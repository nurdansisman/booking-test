import { z } from 'zod';
export declare const bookingSchema: z.ZodObject<{
    userId: z.ZodString;
    date: z.ZodString;
    timeSlot: z.ZodString;
}, z.core.$strip>;
