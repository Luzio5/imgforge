import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString } from 'class-validator';

export class CreateBuildPlanDto {
  @ApiProperty({ example: 'img_abc12345' })
  @IsString()
  @IsNotEmpty()
  imageId!: string;

  @ApiProperty({ example: 'sha-1a2b3c4' })
  @IsString()
  @IsNotEmpty()
  tag!: string;
}
