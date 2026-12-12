import { BadRequestException, ConflictException, Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateBookingDto } from './dto/create-booking.dto';

@Injectable()
export class BookingsService {
  constructor(private readonly prisma: PrismaService) {}

  create(userId: number, { spaceId, startTime, endTime }: CreateBookingDto) {
    const start = new Date(startTime);
    const end = new Date(endTime);
    if (!(start < end)) throw new BadRequestException('End time must be after start time');
    if (start <= new Date()) throw new BadRequestException('Start time must be in the future');

    // Serializable stops two simultaneous requests from both passing the check.
    return this.prisma.$transaction(
      async (tx) => {
        const clash = await tx.booking.findFirst({
          where: { spaceId, status: 'CONFIRMED', startTime: { lt: end }, endTime: { gt: start } },
        });
        if (clash) throw new ConflictException('That space is already booked for part of this time');
        return tx.booking.create({ data: { userId, spaceId, startTime: start, endTime: end } });
      },
      { isolationLevel: 'Serializable' },
    );
  }

  findAll() {
    return this.prisma.booking.findMany({
      include: { space: true, user: { select: { id: true, email: true } } },
      orderBy: { startTime: 'asc' },
    });
  }

  findSpaces() {
    return this.prisma.space.findMany({ orderBy: { name: 'asc' } });
  }
}
