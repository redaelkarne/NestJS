import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { In, Repository } from 'typeorm';

import { Interest } from './entities/interests.entity';

@Injectable()
export class InterestsService {
  constructor(
    @InjectRepository(Interest)
    private readonly interestsRepository: Repository<Interest>,
  ) {}

  async findAll() {
    return this.interestsRepository.find({
      order: {
        name: 'ASC',
      },
    });
  }

  async createDefaultInterestsIfEmpty() {
    const count = await this.interestsRepository.count();

    if (count > 0) {
      return;
    }

    const defaultInterests = [
      'Technologie',
      'Écologie',
      'Finance',
      'Santé',
      'Éducation',
      'Immobilier',
      'Transport',
      'Agriculture',
      'E-commerce',
    ];

    const interests = defaultInterests.map((name) =>
      this.interestsRepository.create({ name }),
    );

    await this.interestsRepository.save(interests);
  }

  async findByIds(ids: string[]) {
    return this.interestsRepository.findBy({ id: In(ids) });
  }
}