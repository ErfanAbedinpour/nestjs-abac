import { AuthenticatedUser } from '../../common/types/authenticated-user.type';
import { AppAbility } from './app-ability';
export declare class AbilityFactory {
    createForUser(user: AuthenticatedUser): AppAbility;
}
