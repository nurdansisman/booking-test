import { Test, TestingModule } from '@nestjs/testing';
import { BookingsService } from './bookings.service';


jest.mock('../db', () => ({
  db: {
    select: jest.fn().mockReturnThis(),
    from: jest.fn().mockReturnThis(),
    where: jest.fn().mockResolvedValue([]), 
    insert: jest.fn().mockReturnThis(),
    values: jest.fn().mockReturnThis(),
    returning: jest.fn().mockResolvedValue([{ id: 1, userId: 'test_user', date: '2026-03-25', timeSlot: '10:00-11:00' }]),
  },
}));

describe('BookingsService', () => {
  let service: BookingsService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [BookingsService],
    }).compile();

    service = module.get<BookingsService>(BookingsService);
  });

  
  it('servis başarıyla tanımlanmalı', () => {
    expect(service).toBeDefined();
  });

  
  it('belirtilen tarih için müsait saatleri getirmeli', async () => {
    const result = await service.getAvailableSessions('2026-03-25');
    
   
    expect(result.date).toEqual('2026-03-25');
   
    expect(result.availableSlots.length).toBeGreaterThan(0);
  });
});