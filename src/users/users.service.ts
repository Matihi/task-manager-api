import { Inject, Injectable } from '@nestjs/common';
import { USERS_REPOSITORY } from './users.token.js';
import type { User, UsersRepository } from './users.types.js';

@Injectable()
export class UsersService {
  constructor(
    @Inject(USERS_REPOSITORY) private readonly repository: UsersRepository,
  ) {}

  async findByEmail(email: string): Promise<User | undefined> {
    return this.repository.findByEmail(email);
  }

  async findById(id: number): Promise<User | undefined> {
    return this.repository.findById(id);
  }

  async create(data: {
    name: string;
    email: string;
    passwordHash: string;
    role: 'user';
  }): Promise<User> {
    const userWithoutId: Omit<User, 'id'> = {
      name: data.name,
      email: data.email,
      passwordHash: data.passwordHash,
      role: data.role,
      refreshHash: null,
    };
    return this.repository.save(userWithoutId);
  }

  async setRefreshHash(id: number, hash: string | null): Promise<void> {
    await this.repository.setRefreshHash(id, hash);
  }
}
