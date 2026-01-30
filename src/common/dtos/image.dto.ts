import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString } from 'class-validator';

export class CreateImageDto {
  @ApiProperty({ example: 'base-runtime' })
  @IsString()
  @IsNotEmpty()
  name!: string;

  @ApiProperty({ example: 'public.ecr.aws/demo/base-runtime' })
  @IsString()
  @IsNotEmpty()
  repository!: string;
}

export class PatchImageDto {
  @ApiProperty({ example: 'security patch rollout' })
  @IsString()
  @IsNotEmpty()
  reason!: string;
}
