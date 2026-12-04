import { Inject, Injectable, OnModuleInit } from '@nestjs/common';
import { USERS_REPOSITORY } from './users.token.js';
import type { User, UsersRepository } from './users.types.js';
import * as bcrypt from 'bcrypt';

@Injectable()
export class UsersService implements OnModuleInit {
  constructor(
    @Inject(USERS_REPOSITORY) private readonly repository: UsersRepository,
  ) {}

  async onModuleInit() {
    await this.seedStaffUser();
  }

  private async seedStaffUser() {
    const name = process.env.STAFF_NAME;
    const email = process.env.STAFF_EMAIL;
    const password = process.env.STAFF_PASSWORD;

    if (!name || !email || !password) {
      return;
    }

    const existing = await this.repository.findByEmail(email);
    if (existing) {
      return;
    }

    const lowerCaseEmail = email.toLowerCase();

    const passwordHash = await bcrypt.hash(password, 10);

    await this.repository.save({
      name,
      email: lowerCaseEmail,
      passwordHash,
      role: 'staff',
      refreshHash: null,
    });
  }

  async findByEmail(email: string): Promise<User | undefined> {
    return this.repository.findByEmail(email.toLowerCase());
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
      email: data.email.toLowerCase(),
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
