/**
 * Role is ONE attribute used in ABAC — not the sole authorization mechanism.
 * RBAC would stop at "ADMIN can do X"; ABAC combines role with department,
 * ownership, resource state, and request context.
 */
export enum Role {
  SUPER_ADMIN = 'SUPER_ADMIN',
  ADMIN = 'ADMIN',
  USER = 'USER',
}
