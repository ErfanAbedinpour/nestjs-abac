import { AuthenticatedUser } from './authenticated-user.type';

declare global {
  namespace Express {
    interface User extends AuthenticatedUser {}
  }
}

export {};
