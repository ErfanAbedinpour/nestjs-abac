import { Role } from '../enums/role.enum';

/**
 * JWT payload — attributes embedded in the token for fast request context.
 * Full user record is still loaded when resource-level checks need fresh data.
 *
 * Example decoded payload:
 * {
 *   "sub": 2,
 *   "email": "alice@acme.com",
 *   "role": "ADMIN",
 *   "department": "engineering",
 *   "iat": 1717000000,
 *   "exp": 1717086400
 * }
 */
export interface JwtPayload {
  sub: number;
  email: string;
  role: Role;
  department: string;
}
