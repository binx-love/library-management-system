import { BadRequestException, ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { CreateBorrowRequestDto } from './dto/create-borrow-request.dto';
import { UpdateBorrowRequestDto } from './dto/update-borrow-request.dto';
import { calculateFine } from './fine-calculator';

const include = { book: true, user: { select: { id: true, email: true } } };
const LOAN_MS = 14 * 24 * 60 * 60 * 1000;

@Injectable()
export class BorrowRequestsService {
  constructor(private readonly prisma: PrismaService) {}

  async create(userId: number, { bookIds }: CreateBorrowRequestDto) {
    const open = await this.prisma.borrowRequest.findFirst({
      where: { userId, bookId: { in: bookIds }, status: { in: ['PENDING', 'APPROVED'] } },
      include: { book: true },
    });
    if (open) throw new ConflictException(`You already have an open request for "${open.book.title}"`);

    return this.prisma.$transaction(
      bookIds.map((bookId) => this.prisma.borrowRequest.create({ data: { userId, bookId } })),
    );
  }

  findAll() {
    return this.prisma.borrowRequest.findMany({ include, orderBy: { createdAt: 'desc' } });
  }

  update(id: number, dto: UpdateBorrowRequestDto) {
    return this.prisma.$transaction(
      async (tx) => {
        const request = await tx.borrowRequest.findUnique({ where: { id }, include });
        if (!request) throw new NotFoundException(`Borrow request ${id} not found`);

        const from = dto.status === 'RETURNED' ? 'APPROVED' : 'PENDING';
        if (request.status !== from) {
          throw new BadRequestException(`Cannot change ${request.status} to ${dto.status}`);
        }

        const data: Prisma.BorrowRequestUpdateInput = { status: dto.status };
        if (dto.status === 'APPROVED') {
          const onLoan = await tx.borrowRequest.count({ where: { bookId: request.bookId, status: 'APPROVED' } });
          if (onLoan >= request.book.totalCopies) throw new ConflictException('No copies available');
          data.dueDate = dto.dueDate ? new Date(dto.dueDate) : new Date(Date.now() + LOAN_MS);
        }
        if (dto.status === 'RETURNED') {
          const returnDate = dto.returnDate ? new Date(dto.returnDate) : new Date();
          data.returnDate = returnDate;
          data.fineAmount = calculateFine(request.dueDate!, returnDate, Number(process.env.FINE_PER_DAY ?? 10));
        }
        return tx.borrowRequest.update({ where: { id }, data, include });
      },
      { isolationLevel: 'Serializable' },
    );
  }
}
