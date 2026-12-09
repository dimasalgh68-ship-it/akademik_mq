import { Body, Controller, Get, Put } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { RoleCode } from '@mq-akademik/shared-types';
import { IsOptional, IsString } from 'class-validator';
import { Roles } from '../common/decorators/roles.decorator';
import { SchoolProfileService } from './school-profile.service';

class UpdateSchoolProfileDto {
  @IsOptional() @IsString() name?: string;
  @IsOptional() @IsString() npsn?: string;
  @IsOptional() @IsString() nss?: string;
  @IsOptional() @IsString() address?: string;
  @IsOptional() @IsString() city?: string;
  @IsOptional() @IsString() province?: string;
  @IsOptional() @IsString() phone?: string;
  @IsOptional() @IsString() email?: string;
  @IsOptional() @IsString() website?: string;
  @IsOptional() @IsString() principalName?: string;
  @IsOptional() @IsString() principalNip?: string;
}

@ApiTags('School Profile')
@ApiBearerAuth()
@Controller('school-profile')
export class SchoolProfileController {
  constructor(private readonly service: SchoolProfileService) {}

  @Get()
  getProfile() {
    return this.service.getProfile();
  }

  @Roles(RoleCode.SUPER_ADMIN, RoleCode.OPERATOR)
  @Put()
  updateProfile(@Body() dto: UpdateSchoolProfileDto) {
    return this.service.updateProfile(dto);
  }
}
