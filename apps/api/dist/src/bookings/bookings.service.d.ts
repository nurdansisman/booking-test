export declare class BookingsService {
    private readonly ALL_SLOTS;
    getAvailableSessions(date: string): Promise<{
        date: string;
        availableSlots: string[];
    }>;
    bookSession(userId: string, date: string, timeSlot: string): Promise<{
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
