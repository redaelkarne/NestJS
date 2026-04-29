import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Put,
  Req,
  UseGuards,
} from '@nestjs/common';

import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';
import { AuthenticatedRequest } from '../common/types/auth.types';
import { UpdateProfileDto } from './dto/update-profile.dto';
import { UpdateUserInterestsDto } from './dto/update-user-interests.dto';
import { UserRole } from './entities/user.entity';
import { UsersService } from './users.service';
  
  @Controller('users')
  export class UsersController {
    constructor(private readonly usersService: UsersService) {}
  
    @Get('profile')
    @UseGuards(JwtAuthGuard)
    async getProfile(@Req() req: AuthenticatedRequest) {
      return this.usersService.findById(req.user.id);
    }
    @Put('profile')
    @UseGuards(JwtAuthGuard)
    updateProfile(
      @Req() req: AuthenticatedRequest,
      @Body() updateProfileDto: UpdateProfileDto,
    ) {
    return this.usersService.updateProfile(req.user.id, updateProfileDto);
    }
  
    @Get()
    @UseGuards(JwtAuthGuard, RolesGuard)
    @Roles(UserRole.ADMIN)
    async findAll() {
      return this.usersService.findAll();
    }
  
    @Delete(':id')
    @UseGuards(JwtAuthGuard, RolesGuard)
    @Roles(UserRole.ADMIN)
    async deleteUser(@Param('id') id: string) {
      await this.usersService.delete(id);
  
      return {
        message: 'Utilisateur supprimé avec succès',
      };
    }
    @Post('interests')
    @UseGuards(JwtAuthGuard)
    updateInterests(
      @Req() req: AuthenticatedRequest,
      @Body() updateUserInterestsDto: UpdateUserInterestsDto,
    ) {
      return this.usersService.updateInterests(
        req.user.id,
        updateUserInterestsDto.interestIds,
      );
    }
  
    @Get('interests')
    @UseGuards(JwtAuthGuard)
    getInterests(@Req() req: AuthenticatedRequest) {
      return this.usersService.getInterests(req.user.id);
    }
  }