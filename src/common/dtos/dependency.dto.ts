import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString } from 'class-validator';

export class CreateDependencyDto {
  @ApiProperty({ example: 'img_source123' })
  @IsString()
  @IsNotEmpty()
  fromImageId!: string;

  @ApiProperty({ example: 'img_target456' })
  @IsString()
  @IsNotEmpty()
  toImageId!: string;

  @ApiProperty({ example: 'v1.2.3' })
  @IsString()
  @IsNotEmpty()
  tag!: string;
}
