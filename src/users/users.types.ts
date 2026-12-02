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
