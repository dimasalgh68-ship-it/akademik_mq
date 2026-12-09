import { Body, Controller, Delete, Get, Param, Post, Put, Query } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { RoleCode } from '@mq-akademik/shared-types';
import { IsBoolean, IsNumber, IsOptional, IsString, IsUUID } from 'class-validator';
import { Roles } from '../common/decorators/roles.decorator';
import { SubjectsService } from './subjects.service';

class CreateSubjectDto {
  @IsUUID() educationLevelId!: string;
  @IsString() code!: string;
  @IsString() name!: string;
  @IsOptional() @IsNumber() kkm?: number;
}

class UpdateSubjectDto {
  @IsOptional() @IsString() name?: string;
  @IsOptional() @IsNumber() kkm?: number;
  @IsOptional() @IsBoolean() isActive?: boolean;
}

@ApiTags('Subjects')
@ApiBearerAuth()
@Controller('subjects')
export class SubjectsController {
  constructor(private readonly service: SubjectsService) {}

  @Get()
  findAll(@Query('educationLevelId') educationLevelId?: string) {
    return this.service.findAll(educationLevelId);
  }

  @Roles(RoleCode.SUPER_ADMIN, RoleCode.OPERATOR)
  @Post()
  create(@Body() dto: CreateSubjectDto) {
    return this.service.create(dto);
  }

  @Roles(RoleCode.SUPER_ADMIN, RoleCode.OPERATOR)
  @Put(':id')
  update(@Param('id') id: string, @Body() dto: UpdateSubjectDto) {
    return this.service.update(id, dto);
  }

  @Roles(RoleCode.SUPER_ADMIN, RoleCode.OPERATOR)
  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.service.remove(id);
  }
}
