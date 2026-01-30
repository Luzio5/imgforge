import { Body, Controller, Delete, Get, Param, Patch, Post } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { ParameterService } from './parameter.service';
import { CreateParameterDto, UpdateParameterDto } from '../../common/dtos/parameter.dto';

@ApiTags('Parameters')
@Controller('parameters')
export class ParameterController {
  constructor(private readonly params: ParameterService) {}

  @Get()
  @ApiOperation({ summary: 'List image parameters' })
  list() {
    return this.params.list();
  }

  @Post()
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Create a parameter for an image' })
  create(@Body() dto: CreateParameterDto) {
    return this.params.create(dto.imageId, dto.key, dto.value, 'demo-user');
  }

  @Patch(':id')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Update a parameter value' })
  update(@Param('id') id: string, @Body() dto: UpdateParameterDto) {
    return this.params.update(id, dto.value, 'demo-user');
  }

  @Delete(':id')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Delete a parameter' })
  delete(@Param('id') id: string) {
    return this.params.delete(id, 'demo-user');
  }
}
