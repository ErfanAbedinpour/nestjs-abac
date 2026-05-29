import { Injectable } from '@nestjs/common';
import { AuthenticatedUser } from '../../common/types/authenticated-user.type';
import { AppAbility } from './app-ability';

/**
 * AbilityFactory — creates a fresh AppAbility per request from the caller's attributes.
 * Request-scoped evaluation ensures department/ownership checks use current data.
 */
@Injectable()
export class AbilityFactory {
  createForUser(user: AuthenticatedUser): AppAbility {
    return new AppAbility(user);
  }
}
