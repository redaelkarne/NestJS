import { Injectable, OnApplicationBootstrap } from '@nestjs/common';

import { InterestsService } from './interests.service';

@Injectable()
export class InterestsSeeder implements OnApplicationBootstrap {
  constructor(private readonly interestsService: InterestsService) {}

  async onApplicationBootstrap() {
    await this.interestsService.createDefaultInterestsIfEmpty();
  }
}
