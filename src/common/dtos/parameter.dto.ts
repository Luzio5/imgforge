import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString } from 'class-validator';

export class CreateParameterDto {
  @ApiProperty({ example: 'img_abc12345' })
  @IsString()
  @IsNotEmpty()
  imageId!: string;

  @ApiProperty({ example: 'NODE_ENV' })
  @IsString()
  @IsNotEmpty()
  key!: string;

  @ApiProperty({ example: 'production' })
  @IsString()
  @IsNotEmpty()
  value!: string;
}

export class UpdateParameterDto {
  @ApiProperty({ example: 'staging' })
  @IsString()
  @IsNotEmpty()
  value!: string;
}
