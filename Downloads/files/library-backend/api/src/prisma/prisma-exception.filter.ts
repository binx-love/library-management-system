import { ArgumentsHost, Catch, ConflictException, NotFoundException, BadRequestException } from '@nestjs/common';
import { BaseExceptionFilter } from '@nestjs/core';
import { Prisma } from '@prisma/client';

/** Turns common Prisma errors into 4xx responses instead of 500s. */
@Catch(Prisma.PrismaClientKnownRequestError)
export class PrismaExceptionFilter extends BaseExceptionFilter {
  catch(error: Prisma.PrismaClientKnownRequestError, host: ArgumentsHost) {
    const mapped =
      error.code === 'P2002' ? new ConflictException('A record with that value already exists')
      : error.code === 'P2003' ? new BadRequestException('Operation violates a relation (check genreId, or remove the genre\'s books first)')
      : error.code === 'P2025' ? new NotFoundException('Record not found')
      : error;
    super.catch(mapped, host);
  }
}
