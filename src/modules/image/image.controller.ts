import { Body, Controller, Delete, Get, Param, Patch, Post } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { ImageService } from './image.service';
import { CreateImageDto, PatchImageDto } from '../../common/dtos/image.dto';

@ApiTags('Images')
@Controller('images')
export class ImageController {
  constructor(private readonly images: ImageService) {}

  @Get()
  @ApiOperation({ summary: 'List images' })
  list() {
    return this.images.list();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get image by id' })
  get(@Param('id') id: string) {
    return this.images.get(id);
  }

  @Post()
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Create a new image record' })
  create(@Body() dto: CreateImageDto) {
    return this.images.create(dto.name, dto.repository, 'demo-user');
  }

  @Patch(':id')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Patch an image (record patching intent)' })
  patch(@Param('id') id: string, @Body() dto: PatchImageDto) {
    return this.images.patch(id, dto.reason, 'demo-user');
  }

  @Delete(':id')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Delete an image record' })
  delete(@Param('id') id: string) {
    return this.images.delete(id, 'demo-user');
  }
}
