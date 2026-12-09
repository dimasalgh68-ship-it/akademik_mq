import { Controller, Get } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { AuthUserProfile } from '@mq-akademik/shared-types';
import { CurrentUser } from '../common/decorators/current-user.decorator';

@ApiTags('Authentication')
@ApiBearerAuth()
@Controller('auth')
export class AuthController {
  @Get('me')
  getProfile(@CurrentUser() user: AuthUserProfile) {
    return user;
  }
}
