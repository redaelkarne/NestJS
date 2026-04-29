import {
    Body,
    Controller,
    Delete,
    Get,
    Param,
    Post,
    Req,
    UseGuards,
  } from '@nestjs/common';
  
  import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
  import { RolesGuard } from '../common/guards/roles.guard';
  import { Roles } from '../common/decorators/roles.decorator';
  import { AuthenticatedRequest } from '../common/types/auth.types';
  import { UserRole } from '../users/entities/user.entity';
  import { CreateInvestmentDto } from './dto/create-investment.dto';
  import { InvestmentsService } from './investments.service';
  
  @Controller('investments')
  export class InvestmentsController {
    constructor(private readonly investmentsService: InvestmentsService) {}
  
    @Post()
    @UseGuards(JwtAuthGuard, RolesGuard)
    @Roles(UserRole.INVESTOR)
    create(
      @Body() createInvestmentDto: CreateInvestmentDto,
      @Req() req: AuthenticatedRequest,
    ) {
      return this.investmentsService.create(createInvestmentDto, req.user);
    }
  
    @Get()
    @UseGuards(JwtAuthGuard, RolesGuard)
    @Roles(UserRole.INVESTOR)
    findMyInvestments(@Req() req: AuthenticatedRequest) {
      return this.investmentsService.findMyInvestments(req.user);
    }
  
    @Get('project/:id')
    @UseGuards(JwtAuthGuard)
    findByProject(@Param('id') id: string, @Req() req: AuthenticatedRequest) {
      return this.investmentsService.findByProject(id, req.user);
    }
  
    @Delete(':id')
    @UseGuards(JwtAuthGuard)
    remove(@Param('id') id: string, @Req() req: AuthenticatedRequest) {
      return this.investmentsService.remove(id, req.user);
    }
  }