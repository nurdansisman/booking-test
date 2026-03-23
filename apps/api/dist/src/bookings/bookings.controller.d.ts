import { BookingsService } from './bookings.service';
export declare class BookingsController {
    private readonly bookingsService;
    constructor(bookingsService: BookingsService);
    getAvailableSessions(date: string): Promise<{
        date: string;
        availableSlots: string[];
    }>;
    bookSession(body: any): Promise<{
        message: string;
        booking: {
            date: string;
            id: number;
            userId: string;
            timeSlot: string;
            createdAt: Date;
        };
    }>;
}
