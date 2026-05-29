import { Role } from '../enums/role.enum';

/** User shape attached to request after JWT validation (class for decorator metadata). */
export class AuthenticatedUser {
  id: number;
  email: string;
  role: Role;
  department: string;
  isActive: boolean;
}
