import { Body, Controller, Delete, Get, Param, Post, Put, Query } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { RoleCode } from '@mq-akademik/shared-types';
import { IsIn, IsOptional, IsString } from 'class-validator';
import { Roles } from '../common/decorators/roles.decorator';
import { StudentsService } from './students.service';

class CreateStudentDto {
  @IsString() nis!: string;
  @IsOptional() @IsString() nisn?: string;
  @IsString() fullName!: string;
  @IsIn(['L', 'P']) gender!: string;
  @IsOptional() @IsString() birthPlace?: string;
  @IsOptional() @IsString() address?: string;
  @IsOptional() @IsString() phone?: string;
  @IsOptional() @IsString() status?: string;
}

class UpdateStudentDto {
  @IsOptional() @IsString() nis?: string;
  @IsOptional() @IsString() nisn?: string;
  @IsOptional() @IsString() fullName?: string;
  @IsOptional() @IsIn(['L', 'P']) gender?: string;
  @IsOptional() @IsString() birthPlace?: string;
  @IsOptional() @IsString() address?: string;
  @IsOptional() @IsString() phone?: string;
  @IsOptional() @IsString() status?: string;
}

@ApiTags('Students')
@ApiBearerAuth()
@Controller('students')
export class StudentsController {
  constructor(private readonly service: StudentsService) {}

  @Get()
  findAll(@Query('search') search?: string) {
    return this.service.findAll(search);
  }

  @Roles(RoleCode.SUPER_ADMIN, RoleCode.OPERATOR)
  @Post()
  create(@Body() dto: CreateStudentDto) {
    return this.service.create(dto);
  }

  @Roles(RoleCode.SUPER_ADMIN, RoleCode.OPERATOR)
  @Put(':id')
  update(@Param('id') id: string, @Body() dto: UpdateStudentDto) {
    return this.service.update(id, dto);
  }

  @Roles(RoleCode.SUPER_ADMIN, RoleCode.OPERATOR)
  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.service.remove(id);
  }
}
