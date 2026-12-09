import { Body, Controller, Get, Put, Query } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { RoleCode } from '@mq-akademik/shared-types';
import { Type } from 'class-transformer';
import {
  IsArray,
  IsNumber,
  IsOptional,
  IsUUID,
  Max,
  Min,
  ValidateNested,
} from 'class-validator';
import { Roles } from '../common/decorators/roles.decorator';
import { FinalGradesService } from './final-grades.service';

class GradeScoreDto {
  @IsUUID() studentId!: string;
  @IsOptional() @IsNumber() @Min(0) @Max(100) finalScore?: number | null;
}

class SaveFinalGradesDto {
  @IsUUID() semesterId!: string;
  @IsUUID() subjectId!: string;
  @IsArray() @ValidateNested({ each: true }) @Type(() => GradeScoreDto) scores!: GradeScoreDto[];
}

@ApiTags('Final Grades')
@ApiBearerAuth()
@Controller('final-grades')
export class FinalGradesController {
  constructor(private readonly service: FinalGradesService) {}

  @Roles(
    RoleCode.SUPER_ADMIN,
    RoleCode.OPERATOR,
    RoleCode.KEPALA_SEKOLAH,
    RoleCode.GURU,
    RoleCode.WALI_KELAS,
  )
  @Get()
  findByClass(
    @Query('semesterId') semesterId?: string,
    @Query('classroomId') classroomId?: string,
    @Query('subjectId') subjectId?: string,
  ) {
    return this.service.findByClass(semesterId, classroomId, subjectId);
  }

  // shortcut: any guru may edit any class; scope to TeachingAssignment once teacher accounts are linked.
  @Roles(RoleCode.SUPER_ADMIN, RoleCode.OPERATOR, RoleCode.GURU, RoleCode.WALI_KELAS)
  @Put()
  save(@Body() dto: SaveFinalGradesDto) {
    return this.service.save(dto);
  }
}
