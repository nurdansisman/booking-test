"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.BookingsService = void 0;
const common_1 = require("@nestjs/common");
const db_1 = require("../db");
const schema_1 = require("../db/schema");
const drizzle_orm_1 = require("drizzle-orm");
let BookingsService = class BookingsService {
    ALL_SLOTS = [
        '09:00 am', '10:00 AM', '11:00 AM',
        '12:00 PM', '01:00 PM', '02:00 PM',
        '03:00 PM', '04:00 PM'
    ];
    async getAvailableSessions(date) {
        const bookedSessions = await db_1.db
            .select()
            .from(schema_1.bookings)
            .where((0, drizzle_orm_1.eq)(schema_1.bookings.date, date));
        const bookedTimeSlots = bookedSessions.map(b => b.timeSlot);
        const availableSlots = this.ALL_SLOTS.filter(slot => !bookedTimeSlots.includes(slot));
        return {
            date,
            availableSlots,
        };
    }
    async bookSession(userId, date, timeSlot) {
        const existingBooking = await db_1.db
            .select()
            .from(schema_1.bookings)
            .where((0, drizzle_orm_1.and)((0, drizzle_orm_1.eq)(schema_1.bookings.date, date), (0, drizzle_orm_1.eq)(schema_1.bookings.timeSlot, timeSlot)));
        if (existingBooking.length > 0) {
            throw new common_1.ConflictException('This time slot is already booked! Double booking is not allowed.');
        }
        const newBooking = await db_1.db
            .insert(schema_1.bookings)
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
};
exports.BookingsService = BookingsService;
exports.BookingsService = BookingsService = __decorate([
    (0, common_1.Injectable)()
], BookingsService);
//# sourceMappingURL=bookings.service.js.map