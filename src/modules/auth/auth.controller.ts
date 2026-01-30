import { Controller, Get, Headers } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { AuthService } from './auth.service';
import { Public } from './public.decorator';

@ApiTags('Auth')
@Controller('auth')
export class AuthController {
  constructor(private readonly auth: AuthService) {}

  @Get('validate')
  @Public()
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Validate a bearer token against Okta' })
  async validate(@Headers('authorization') authHeader?: string) {
    const token = authHeader?.replace('Bearer ', '') ?? '';
    return this.auth.validate(token);
  }
}
