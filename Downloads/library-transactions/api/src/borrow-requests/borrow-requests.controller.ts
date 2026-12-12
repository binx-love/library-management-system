import { Body, Controller, Get, Param, ParseIntPipe, Patch, Post, Req, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { Roles } from '../auth/roles.decorator';
import { RolesGuard } from '../auth/roles.guard';
import { BorrowRequestsService } from './borrow-requests.service';
import { CreateBorrowRequestDto } from './dto/create-borrow-request.dto';
import { UpdateBorrowRequestDto } from './dto/update-borrow-request.dto';

@Controller('borrow-requests')
@UseGuards(JwtAuthGuard, RolesGuard)
export class BorrowRequestsController {
  constructor(private readonly requests: BorrowRequestsService) {}

  @Post()
  create(@Req() req: { user: { id: number } }, @Body() dto: CreateBorrowRequestDto) {
    return this.requests.create(req.user.id, dto);
  }

  @Get()
  @Roles('LIBRARIAN')
  findAll() {
    return this.requests.findAll();
  }

  @Patch(':id')
  @Roles('LIBRARIAN')
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateBorrowRequestDto) {
    return this.requests.update(id, dto);
  }
}
