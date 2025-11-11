import { IsInt, Min, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateScoreDto {
  @ApiProperty()
  @IsInt()
  userId!: number;

  @ApiProperty()
  @IsInt()
  @Min(0)
  value!: number;

  @ApiProperty()
  @IsString()
  mode!: string;
}
