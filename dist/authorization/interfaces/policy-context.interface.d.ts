import { Request } from 'express';
import { Action } from '../../common/enums/action.enum';
import { Subject } from '../../common/enums/subject.enum';
import { AuthenticatedUser } from '../../common/types/authenticated-user.type';
import { User } from '../../user/entities/user.entity';
export interface PolicyContext {
    user: AuthenticatedUser;
    action: Action;
    subject: Subject;
    resource?: User;
    request: Request;
}
