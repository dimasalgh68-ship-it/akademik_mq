import { Body, Controller, Delete, Get, Param, Post, Query } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { RoleCode } from '@mq-akademik/shared-types';
import { IsInt, IsOptional, IsString, IsUUID } from 'class-validator';
import { Roles } from '../common/decorators/roles.decorator';
import { ClassroomsService } from './classrooms.service';

class CreateClassroomDto {
  @IsUUID() academicYearId!: string;
  @IsUUID() educationLevelId!: string;
  @IsUUID() gradeId!: string;
  @IsOptional() @IsUUID() homeroomTeacherId?: string;
  @IsString() name!: string;
  @IsOptional() @IsInt() capacity?: number;
}

class AssignStudentDto {
  @IsUUID() studentId!: string;
}

@ApiTags('Classrooms')
@ApiBearerAuth()
@Controller('classrooms')
export class ClassroomsController {
  constructor(private readonly service: ClassroomsService) {}

  @Get()
  findAll(@Query('academicYearId') academicYearId?: string) {
    return this.service.findAll(academicYearId);
  }

  @Roles(RoleCode.SUPER_ADMIN, RoleCode.OPERATOR)
  @Post()
  create(@Body() dto: CreateClassroomDto) {
    return this.service.create(dto);
  }

  @Roles(RoleCode.SUPER_ADMIN, RoleCode.OPERATOR)
  @Post(':id/students')
  assignStudent(@Param('id') id: string, @Body() dto: AssignStudentDto) {
    return this.service.assignStudent(id, dto.studentId);
  }

  @Roles(RoleCode.SUPER_ADMIN, RoleCode.OPERATOR)
  @Delete(':id/students/:studentId')
  removeStudent(@Param('id') id: string, @Param('studentId') studentId: string) {
    return this.service.removeStudent(id, studentId);
  }

  @Roles(RoleCode.SUPER_ADMIN, RoleCode.OPERATOR)
  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.service.remove(id);
  }
}
