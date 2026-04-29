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
  
  import { ProjectsService } from './projects.service';
  import { CreateProjectDto } from './dto/create-project.dto';
  import { UpdateProjectDto } from './dto/update-project.dto';
  import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
  import { RolesGuard } from '../common/guards/roles.guard';
  import { Roles } from '../common/decorators/roles.decorator';
  import { UserRole } from '../users/entities/user.entity';
  
  @Controller('projects')
  export class ProjectsController {
    constructor(private readonly projectsService: ProjectsService) {}
  
    @Post()
    @UseGuards(JwtAuthGuard, RolesGuard)
    @Roles(UserRole.ENTREPRENEUR)
    create(@Body() createProjectDto: CreateProjectDto, @Req() req: any) {
      return this.projectsService.create(createProjectDto, req.user);
    }
  
    @Get()
    @UseGuards(JwtAuthGuard)
    findAll() {
      return this.projectsService.findAll();
    }
    
    @Get('recommended')
    @UseGuards(JwtAuthGuard)
    findRecommended(@Req() req: any) {
      return this.projectsService.findRecommendedForUser(req.user.id);
    }
    @Get(':id')
    @UseGuards(JwtAuthGuard)
    findOne(@Param('id') id: string) {
      return this.projectsService.findOne(id);
    }
  
    @Put(':id')
    @UseGuards(JwtAuthGuard, RolesGuard)
    @Roles(UserRole.ENTREPRENEUR)
    update(
      @Param('id') id: string,
      @Body() updateProjectDto: UpdateProjectDto,
      @Req() req: any,
    ) {
      return this.projectsService.update(id, updateProjectDto, req.user);
    }
  
    @Delete(':id')
    @UseGuards(JwtAuthGuard)
    remove(@Param('id') id: string, @Req() req: any) {
      return this.projectsService.remove(id, req.user);
    }
  }