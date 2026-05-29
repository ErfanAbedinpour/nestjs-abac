import { Action } from '../../common/enums/action.enum';
import { Subject } from '../../common/enums/subject.enum';
import { AuthenticatedUser } from '../../common/types/authenticated-user.type';
import { User } from '../../user/entities/user.entity';
export declare class AppAbility {
    private readonly user;
    private readonly rules;
    constructor(user: AuthenticatedUser);
    private buildRules;
    can(action: Action, subject: Subject, resource?: User): boolean;
}
