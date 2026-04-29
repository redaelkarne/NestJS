import { IsNumber, IsUUID, Min } from 'class-validator';

export class CreateInvestmentDto {
  @IsUUID()
  projectId: string;

  @IsNumber()
  @Min(1)
  amount: number;
}