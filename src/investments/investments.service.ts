import {
    ForbiddenException,
    Injectable,
    NotFoundException,
  } from '@nestjs/common';
  import { InjectRepository } from '@nestjs/typeorm';
  import { Repository } from 'typeorm';
  
  import { AuthenticatedUser } from '../common/types/auth.types';
  import { Project } from '../projects/entities/project.entity';
  import { UserRole } from '../users/entities/user.entity';
  import { CreateInvestmentDto } from './dto/create-investment.dto';
  import { Investment } from './entities/investment.entity';
  
  @Injectable()
  export class InvestmentsService {
    constructor(
      @InjectRepository(Investment)
      private readonly investmentsRepository: Repository<Investment>,
  
      @InjectRepository(Project)
      private readonly projectsRepository: Repository<Project>,
    ) {}
  
    async create(
      createInvestmentDto: CreateInvestmentDto,
      user: AuthenticatedUser,
    ) {
      const project = await this.projectsRepository.findOne({
        where: { id: createInvestmentDto.projectId },
      });
  
      if (!project) {
        throw new NotFoundException('Projet introuvable');
      }
  
      const investment = this.investmentsRepository.create({
        amount: createInvestmentDto.amount,
        projectId: createInvestmentDto.projectId,
        investorId: user.id,
      });
  
      return this.investmentsRepository.save(investment);
    }
  
    async findMyInvestments(user: AuthenticatedUser) {
      return this.investmentsRepository.find({
        where: {
          investorId: user.id,
        },
        relations: ['project', 'investor'],
        order: {
          date: 'DESC',
        },
      });
    }
  
    async findByProject(projectId: string, user: AuthenticatedUser) {
      const project = await this.projectsRepository.findOne({
        where: { id: projectId },
      });
  
      if (!project) {
        throw new NotFoundException('Projet introuvable');
      }
  
      const isOwner = project.ownerId === user.id;
      const isAdmin = user.role === UserRole.ADMIN;
  
      if (!isOwner && !isAdmin) {
        throw new ForbiddenException(
          'Vous ne pouvez voir les investissements que de vos propres projets',
        );
      }
  
      return this.investmentsRepository.find({
        where: {
          projectId,
        },
        relations: ['investor', 'project'],
        order: {
          date: 'DESC',
        },
      });
    }
  
    async remove(id: string, user: AuthenticatedUser) {
      const investment = await this.investmentsRepository.findOne({
        where: { id },
      });
  
      if (!investment) {
        throw new NotFoundException('Investissement introuvable');
      }
  
      const isOwner = investment.investorId === user.id;
      const isAdmin = user.role === UserRole.ADMIN;
  
      if (!isOwner && !isAdmin) {
        throw new ForbiddenException(
          'Vous ne pouvez annuler que vos propres investissements',
        );
      }
  
      await this.investmentsRepository.delete(id);
  
      return {
        message: 'Investissement annulé avec succès',
      };
    }
  }