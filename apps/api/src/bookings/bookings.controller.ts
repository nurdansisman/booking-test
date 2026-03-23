import { Controller, Get, Post, Body, Query, BadRequestException } from '@nestjs/common';
import { BookingsService } from './bookings.service';
import { bookingSchema } from './bookings.dto';

@Controller('bookings')
export class BookingsController {
  constructor(private readonly bookingsService: BookingsService) {}

  @Get('available')
  getAvailableSessions(@Query('date') date: string) {
    return this.bookingsService.getAvailableSessions(date);
  }

  @Post()
  bookSession(@Body() body: any) {
   
    const validationResult = bookingSchema.safeParse(body);

 
    if (!validationResult.success) {
      throw new BadRequestException(validationResult.error.format());
    }

    
    const { userId, date, timeSlot } = validationResult.data;
    return this.bookingsService.bookSession(userId, date, timeSlot);
  }
}