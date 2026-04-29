import {
    BadRequestException,
    Injectable,
    UnauthorizedException,
  } from '@nestjs/common';
  import { JwtService } from '@nestjs/jwt';
  import * as bcrypt from 'bcrypt';
  
  import { UsersService } from '../users/users.service';
  import { RegisterDto } from './dto/register.dto';
  import { LoginDto } from './dto/login.dto';
  
  @Injectable()
  export class AuthService {
    constructor(
      private readonly usersService: UsersService,
      private readonly jwtService: JwtService,
    ) {}
  
    async register(registerDto: RegisterDto) {
      const existingUser = await this.usersService.findByEmail(registerDto.email);
  
      if (existingUser) {
        throw new BadRequestException('Cet email est déjà utilisé');
      }
  
      const hashedPassword = await bcrypt.hash(registerDto.password, 10);
  
      const user = await this.usersService.create({
        email: registerDto.email,
        password: hashedPassword,
        firstname: registerDto.firstname,
        lastname: registerDto.lastname,
        role: registerDto.role,
      });
  
      const { password, ...userWithoutPassword } = user;
  
      return {
        message: 'Inscription réussie',
        user: userWithoutPassword,
      };
    }
  
    async login(loginDto: LoginDto) {
      const user = await this.usersService.findByEmail(loginDto.email);
  
      if (!user) {
        throw new UnauthorizedException('Email ou mot de passe incorrect');
      }
  
      const isPasswordValid = await bcrypt.compare(
        loginDto.password,
        user.password,
      );
  
      if (!isPasswordValid) {
        throw new UnauthorizedException('Email ou mot de passe incorrect');
      }
  
      const payload = {
        sub: user.id,
        email: user.email,
        role: user.role,
      };
  
      const token = await this.jwtService.signAsync(payload);
  
      return {
        access_token: token,
        user: {
          id: user.id,
          email: user.email,
          firstname: user.firstname,
          lastname: user.lastname,
          role: user.role,
        },
      };
    }
  }