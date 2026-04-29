import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { In, Repository } from 'typeorm';
import { Interest } from '../interests/entities/interests.entity';
import { UpdateProfileDto } from './dto/update-profile.dto';
import { User } from './entities/user.entity';


@Injectable()
export class UsersService {
    constructor(
        @InjectRepository(User)
        private readonly usersRepository: Repository<User>,
      
        @InjectRepository(Interest)
        private readonly interestsRepository: Repository<Interest>,
      ) {}

  async create(user: Partial<User>): Promise<User> {
    const newUser = this.usersRepository.create(user);
    return this.usersRepository.save(newUser);
  }

  async findByEmail(email: string): Promise<User | null> {
    return this.usersRepository
      .createQueryBuilder('user')
      .addSelect('user.password')
      .where('user.email = :email', { email })
      .getOne();
  }

  async findById(id: string): Promise<User> {
    const user = await this.usersRepository.findOne({
      where: { id },
    });

    if (!user) {
      throw new NotFoundException('Utilisateur introuvable');
    }

    return user;
  }

  async findAll(): Promise<User[]> {
    return this.usersRepository.find({
      order: {
        createdAt: 'DESC',
      },
    });
  }

  async delete(id: string): Promise<void> {
    const result = await this.usersRepository.delete(id);

    if (result.affected === 0) {
      throw new NotFoundException('Utilisateur introuvable');
    }
  }
  async updateInterests(userId: string, interestIds: string[]) {
    const user = await this.usersRepository.findOne({
      where: { id: userId },
      relations: ['interests'],
    });

    if (!user) {
      throw new NotFoundException('Utilisateur introuvable');
    }

    const interests = await this.interestsRepository.findBy({
      id: In(interestIds),
    });

    if (interests.length !== interestIds.length) {
      throw new BadRequestException('Un ou plusieurs intérêts sont invalides');
    }

    user.interests = interests;

    const savedUser = await this.usersRepository.save(user);

    const { password, ...userWithoutPassword } = savedUser;

    return {
      message: 'Centres d’intérêt mis à jour avec succès',
      user: userWithoutPassword,
    };
  }

  async getInterests(userId: string) {
    const user = await this.usersRepository.findOne({
      where: { id: userId },
      relations: ['interests'],
    });

    if (!user) {
      throw new NotFoundException('Utilisateur introuvable');
    }

    return user.interests;
  }
  async updateProfile(userId: string, updateProfileDto: UpdateProfileDto) {
    const user = await this.findById(userId);
  
    if (updateProfileDto.email && updateProfileDto.email !== user.email) {
      const existingUser = await this.findByEmail(updateProfileDto.email);
  
      if (existingUser) {
        throw new BadRequestException('Cet email est déjà utilisé');
      }
    }
  
    Object.assign(user, updateProfileDto);
  
    const savedUser = await this.usersRepository.save(user);
  
    const { password, ...userWithoutPassword } = savedUser;
  
    return {
      message: 'Profil mis à jour avec succès',
      user: userWithoutPassword,
    };
  }
}