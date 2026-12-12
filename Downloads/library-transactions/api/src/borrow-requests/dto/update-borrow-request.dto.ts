import { IsIn, IsISO8601, IsOptional } from 'class-validator';

export class UpdateBorrowRequestDto {
  @IsIn(['APPROVED', 'REJECTED', 'RETURNED'])
  status: 'APPROVED' | 'REJECTED' | 'RETURNED';

  @IsOptional()
  @IsISO8601()
  dueDate?: string; // used when approving; defaults to 14 days from now

  @IsOptional()
  @IsISO8601()
  returnDate?: string; // used when returning; defaults to now
}
