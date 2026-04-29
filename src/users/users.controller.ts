import {
    Controller,
    Delete,
    Get,
    Param,
    Req,
    UseGuards,
  } from '@nestjs/common';
  
  import { UsersService } from './users.service';
  import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
  import { RolesGuard } from '../common/guards/roles.guard';
  import { Roles } from '../common/decorators/roles.decorator';
  import { UserRole } from './entities/user.entity';
  import { Body, Post } from '@nestjs/common';
  import { UpdateUserInterestsDto } from './dto/update-user-interests.dto';
  import { Put } from '@nestjs/common';
  import { UpdateProfileDto } from './dto/update-profile.dto';
  
  @Controller('users')
  export class UsersController {
    constructor(private readonly usersService: UsersService) {}
  
    @Get('profile')
    @UseGuards(JwtAuthGuard)
    async getProfile(@Req() req: any) {
      const user = await this.usersService.findById(req.user.id);
  
      const { password, ...userWithoutPassword } = user;
  
      return userWithoutPassword;
    }
    @Put('profile')
    @UseGuards(JwtAuthGuard)
    updateProfile(@Req() req: any, @Body() updateProfileDto: UpdateProfileDto) {
    return this.usersService.updateProfile(req.user.id, updateProfileDto);
    }
  
    @Get()
    @UseGuards(JwtAuthGuard, RolesGuard)
    @Roles(UserRole.ADMIN)
    async findAll() {
      const users = await this.usersService.findAll();
  
      return users.map((user) => {
        const { password, ...userWithoutPassword } = user;
        return userWithoutPassword;
      });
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
      @Req() req: any,
      @Body() updateUserInterestsDto: UpdateUserInterestsDto,
    ) {
      return this.usersService.updateInterests(
        req.user.id,
        updateUserInterestsDto.interestIds,
      );
    }
  
    @Get('interests')
    @UseGuards(JwtAuthGuard)
    getInterests(@Req() req: any) {
      return this.usersService.getInterests(req.user.id);
    }
  }