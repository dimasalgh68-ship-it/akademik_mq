import { Body, Controller, Get, Param, Patch, Put } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { RoleCode } from '@mq-akademik/shared-types';
import { IsBoolean, IsString } from 'class-validator';
import { Roles } from '../common/decorators/roles.decorator';
import { UsersService } from './users.service';

class AssignRoleDto {
  @IsString()
  roleCode!: string;
}

class ToggleActiveDto {
  @IsBoolean()
  isActive!: boolean;
}

@ApiTags('Users')
@ApiBearerAuth()
@Roles(RoleCode.SUPER_ADMIN)
@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get()
  findAll() {
    return this.usersService.findAll();
  }

  @Get('roles')
  findRoles() {
    return this.usersService.findRoles();
  }

  @Put(':id/role')
  assignRole(@Param('id') id: string, @Body() dto: AssignRoleDto) {
    return this.usersService.assignRole(id, dto.roleCode);
  }

  @Patch(':id/status')
  toggleActive(@Param('id') id: string, @Body() dto: ToggleActiveDto) {
    return this.usersService.toggleActive(id, dto.isActive);
  }
}
