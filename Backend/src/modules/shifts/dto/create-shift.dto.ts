import { IsOptional, IsString, IsNumber } from 'class-validator';

export class CreateShiftDto {
  @IsString()
  name: string;

  @IsOptional()
  @IsString()
  start_time?: string;

  @IsOptional()
  @IsString()
  end_time?: string;

  @IsOptional()
  @IsNumber()
  break_minutes?: number;
}
