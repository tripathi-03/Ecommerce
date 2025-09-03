import { SetMetadata } from '@nestjs/common';

export const RoleIds = {
  User: '256f7df9-41b7-48ac-aca4-6ebc774d5ad6',
  Admin: '32b20376-0c16-4f51-b2b6-bd1dd3e1d5cb',
  Moderator: 'd8e626a1-4998-4ac5-b84b-011a7fa444fd',
} as const;

export const ROLES_KEY = 'roles';
export const Role = (roles: (keyof typeof RoleIds)[]) => {
  const roleIds = roles.map((role) => RoleIds[role]); // Convert role names to their corresponding IDs
  return SetMetadata(ROLES_KEY, roleIds);
};
