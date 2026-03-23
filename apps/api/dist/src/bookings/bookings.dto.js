"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.bookingSchema = void 0;
const zod_1 = require("zod");
exports.bookingSchema = zod_1.z.object({
    userId: zod_1.z.string().min(1, "User ID is required"),
    date: zod_1.z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Invalid date format (Expected YYYY-MM-DD)"),
    timeSlot: zod_1.z.string().regex(/^\d{2}:\d{2}\s?(am|pm|AM|PM)$/, "Invalid time format (Expected HH:MM AM/PM)"),
});
//# sourceMappingURL=bookings.dto.js.map