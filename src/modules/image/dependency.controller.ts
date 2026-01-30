import { Body, Controller, Delete, Get, Param, Post } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { DependencyService } from './dependency.service';
import { CreateDependencyDto } from '../../common/dtos/dependency.dto';

@ApiTags('Dependencies')
@Controller('dependencies')
export class DependencyController {
  constructor(private readonly deps: DependencyService) {}

  @Get()
  @ApiOperation({ summary: 'List image dependencies' })
  list() {
    return this.deps.list();
  }

  @Post()
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Create a dependency between images' })
  create(@Body() dto: CreateDependencyDto) {
    return this.deps.create(dto.fromImageId, dto.toImageId, dto.tag, 'demo-user');
  }

  @Delete(':id')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Delete a dependency' })
  delete(@Param('id') id: string) {
    return this.deps.delete(id, 'demo-user');
  }
}
