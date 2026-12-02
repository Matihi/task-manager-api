export const Roles = ['user', 'staff'] as const;
export type Role = (typeof Roles)[number];

export interface User {
  id: number;
  name: string;
  email: string;
  passwordHash: string;
  roles: Role[];
  refreshHash: string | null;
}

export interface UsersRepository {
  findByEmail(email: string): Promise<User | undefined>;
  findById(id: number): Promise<User | undefined>;
  save(userData: Omit<User, 'id'>): Promise<User>;
  setRefreshHash(id: number, hash: string | null): Promise<void>;
}
