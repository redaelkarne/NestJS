import {
    IsEmail,
    IsEnum,
    IsOptional,
    IsString,
    MinLength,
  } from 'class-validator';
  
  import { UserRole } from '../../users/entities/user.entity';
  
  export class RegisterDto {
    @IsEmail()
    email: string;
  
    @IsString()
    @MinLength(6)
    password: string;
  
    @IsOptional()
    @IsString()
    firstname?: string;
  
    @IsOptional()
    @IsString()
    lastname?: string;
  
    @IsEnum(UserRole)
    role: UserRole;
  }