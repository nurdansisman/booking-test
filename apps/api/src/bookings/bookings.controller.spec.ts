import { Test, TestingModule } from '@nestjs/testing';
import { BookingsController } from './bookings.controller';
import { BookingsService } from './bookings.service';

describe('BookingsController', () => {
  let controller: BookingsController;

 // Simulation of the service so that the controller can test it.
  const mockBookingsService = {
    getAvailableSessions: jest.fn(),
    bookSession: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [BookingsController],
      providers: [
        {
          provide: BookingsService,
          useValue: mockBookingsService, 
        },
      ],
    }).compile();

    controller = module.get<BookingsController>(BookingsController);
  });

  it('controller başarıyla tanımlanmalı', () => {
    expect(controller).toBeDefined();
  });
})