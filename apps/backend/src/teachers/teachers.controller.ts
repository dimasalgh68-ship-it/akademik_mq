import { Body, Controller, Delete, Get, Param, Post, Put, Query } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { RoleCode } from '@mq-akademik/shared-types';
import { IsBoolean, IsIn, IsOptional, IsString } from 'class-validator';
import { Roles } from '../common/decorators/roles.decorator';
import { TeachersService } from './teachers.service';

class CreateTeacherDto {
  @IsOptional() @IsString() nip?: string;
  @IsOptional() @IsString() nuptk?: string;
  @IsString() fullName!: string;
  @IsIn(['L', 'P']) gender!: string;
  @IsOptional() @IsString() email?: string;
  @IsOptional() @IsString() phone?: string;
  @IsOptional() @IsString() employmentStatus?: string;
}

class UpdateTeacherDto {
  @IsOptional() @IsString() nip?: string;
  @IsOptional() @IsString() nuptk?: string;
  @IsOptional() @IsString() fullName?: string;
  @IsOptional() @IsIn(['L', 'P']) gender?: string;
  @IsOptional() @IsString() email?: string;
  @IsOptional() @IsString() phone?: string;
  @IsOptional() @IsString() employmentStatus?: string;
  @IsOptional() @IsBoolean() isActive?: boolean;
}

@ApiTags('Teachers')
@ApiBearerAuth()
@Controller('teachers')
export class TeachersController {
  constructor(private readonly service: TeachersService) {}

  @Get()
  findAll(@Query('search') search?: string) {
    return this.service.findAll(search);
  }

  @Roles(RoleCode.SUPER_ADMIN, RoleCode.OPERATOR)
  @Post()
  create(@Body() dto: CreateTeacherDto) {
    return this.service.create(dto);
  }

  @Roles(RoleCode.SUPER_ADMIN, RoleCode.OPERATOR)
  @Put(':id')
  update(@Param('id') id: string, @Body() dto: UpdateTeacherDto) {
    return this.service.update(id, dto);
  }

  @Roles(RoleCode.SUPER_ADMIN, RoleCode.OPERATOR)
  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.service.remove(id);
  }
}
