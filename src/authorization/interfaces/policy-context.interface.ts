import { Request } from 'express';
import { Action } from '../../common/enums/action.enum';
import { Subject } from '../../common/enums/subject.enum';
import { AuthenticatedUser } from '../../common/types/authenticated-user.type';
import { User } from '../../user/entities/user.entity';

/**
 * ABAC evaluation context — bundles every attribute needed for a decision:
 * - who (user + role + department)
 * - what action
 * - which resource (with its attributes)
 * - HTTP request metadata
 */
export interface PolicyContext {
  user: AuthenticatedUser;
  action: Action;
  subject: Subject;
  /** Target resource loaded from DB (e.g. user being accessed by :id). */
  resource?: User;
  request: Request;
}
