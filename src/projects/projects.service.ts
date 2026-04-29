import {
    ForbiddenException,
    Injectable,
    NotFoundException,
  } from '@nestjs/common';
  import { InjectRepository } from '@nestjs/typeorm';
  import { Repository } from 'typeorm';
  
  import { AuthenticatedUser } from '../common/types/auth.types';
  import { Project } from './entities/project.entity';
  import { CreateProjectDto } from './dto/create-project.dto';
  import { UpdateProjectDto } from './dto/update-project.dto';
  import { UserRole } from '../users/entities/user.entity';
  
  @Injectable()
  export class ProjectsService {
    constructor(
      @InjectRepository(Project)
      private readonly projectsRepository: Repository<Project>,
    ) {}
  
    async create(createProjectDto: CreateProjectDto, user: AuthenticatedUser) {
      const project = this.projectsRepository.create({
        ...createProjectDto,
        ownerId: user.id,
      });
  
      return this.projectsRepository.save(project);
    }
  
    async findAll() {
      return this.projectsRepository.find({
        relations: ['owner'],
        order: {
          createdAt: 'DESC',
        },
      });
    }
  
    async findOne(id: string) {
      const project = await this.projectsRepository.findOne({
        where: { id },
        relations: ['owner'],
      });
  
      if (!project) {
        throw new NotFoundException('Projet introuvable');
      }
  
      return project;
    }
  
    async update(
      id: string,
      updateProjectDto: UpdateProjectDto,
      user: AuthenticatedUser,
    ) {
      const project = await this.findOne(id);
  
      if (project.ownerId !== user.id) {
        throw new ForbiddenException('Vous ne pouvez modifier que vos propres projets');
      }
  
      await this.projectsRepository.update(id, updateProjectDto);
  
      return this.findOne(id);
    }
  
    async remove(id: string, user: AuthenticatedUser) {
      const project = await this.findOne(id);
  
      const isOwner = project.ownerId === user.id;
      const isAdmin = user.role === UserRole.ADMIN;
  
      if (!isOwner && !isAdmin) {
        throw new ForbiddenException('Vous ne pouvez supprimer que vos propres projets');
      }
  
      await this.projectsRepository.delete(id);
  
      return {
        message: 'Projet supprimé avec succès',
      };
    }
  async findRecommendedForUser(userId: string) {
    return this.projectsRepository
      .createQueryBuilder('project')
      .leftJoinAndSelect('project.owner', 'owner')
      .innerJoin('users', 'user', 'user.id = :userId', { userId })
      .innerJoin('user_interests', 'ui', 'ui.userId = user.id')
      .innerJoin('interests', 'interest', 'interest.id = ui.interestId')
      .where('project.category = interest.name')
      .orderBy('project.createdAt', 'DESC')
      .getMany();
  }
  }