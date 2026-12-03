import { Module } from '@nestjs/common';

import { UsersController } from './users.controller.js';
import { UsersService } from './users.service.js';
import { USERS_REPOSITORY } from './users.token.js';
import { InMemoryUsersRepository } from './users.repository.js';

@Module({
  controllers: [UsersController],
  providers: [
    UsersService,
    InMemoryUsersRepository,
    {
      provide: USERS_REPOSITORY,
      useExisting: InMemoryUsersRepository,
    },
  ],
  exports: [UsersService],
})
export class UsersModule {}