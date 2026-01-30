import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { BuildService } from './build.service';
import { CreateBuildPlanDto } from '../../common/dtos/build.dto';

@ApiTags('Builds')
@Controller('builds')
export class BuildController {
  constructor(private readonly builds: BuildService) {}

  @Get()
  @ApiOperation({ summary: 'List build plans' })
  list() {
    return this.builds.list();
  }

  @Post('plan')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Create a build plan' })
  plan(@Body() dto: CreateBuildPlanDto) {
    return this.builds.plan(dto.imageId, dto.tag, 'demo-user');
  }

  @Post('apply/:id')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Apply a build plan (simulate build)' })
  apply(@Param('id') id: string) {
    return this.builds.apply(id, 'demo-user');
  }
}
