import { Injectable } from '@nestjs/common';
import type { User, UsersRepository } from './users.types.js';

@Injectable()
export class InMemoryUsersRepository implements UsersRepository {
  private users = new Map<number, User>();
  private nextId = 1;

  async findByEmail(email: string): Promise<User | undefined> {
    for (const user of this.users.values()) {
      if (user.email.toLowerCase() === email.toLowerCase()) {
        return user;
      }
    }

    return undefined;
  }

  async findById(id: number): Promise<User | undefined> {
    return this.users.get(id);
  }

  async save(userData: Omit<User, 'id'>): Promise<User> {
    const id = this.nextId++;

    const user: User = {
      id,
      ...userData,
    };

    this.users.set(id, user);

    return user;
  }

  async setRefreshHash(
    id: number,
    hash: string | null,
  ): Promise<void> {
    const user = this.users.get(id);

    if (user) {
      user.refreshHash = hash;
    }
  }
}