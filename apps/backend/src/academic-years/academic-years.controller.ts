import { Body, Controller, Get, Param, Patch, Post } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { RoleCode } from '@mq-akademik/shared-types';
import { IsBoolean, IsDateString, IsOptional, IsString } from 'class-validator';
import { Roles } from '../common/decorators/roles.decorator';
import { AcademicYearsService } from './academic-years.service';

class CreateAcademicYearDto {
  @IsString() name!: string;
  @IsDateString() startDate!: string;
  @IsDateString() endDate!: string;
  @IsOptional() @IsBoolean() isActive?: boolean;
}

@ApiTags('Academic Years')
@ApiBearerAuth()
@Controller('academic-years')
export class AcademicYearsController {
  constructor(private readonly service: AcademicYearsService) {}

  @Get()
  findAll() {
    return this.service.findAll();
  }

  @Get('education-levels')
  findEducationLevels() {
    return this.service.findEducationLevels();
  }

  @Roles(RoleCode.SUPER_ADMIN, RoleCode.OPERATOR)
  @Post()
  create(@Body() dto: CreateAcademicYearDto) {
    return this.service.create(dto);
  }

  @Roles(RoleCode.SUPER_ADMIN, RoleCode.OPERATOR)
  @Patch('semesters/:semesterId/activate')
  activateSemester(@Param('semesterId') semesterId: string) {
    return this.service.activateSemester(semesterId);
  }
}
