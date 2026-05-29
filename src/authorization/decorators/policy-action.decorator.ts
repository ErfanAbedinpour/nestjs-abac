import { SetMetadata } from '@nestjs/common';
import { Action } from '../../common/enums/action.enum';
import { Subject } from '../../common/enums/subject.enum';

export const POLICY_ACTION_KEY = 'policy_action';
export const POLICY_SUBJECT_KEY = 'policy_subject';

/** Binds ABAC action + subject to a route for PoliciesGuard context building. */
export const PolicyAction = (action: Action, subject: Subject) => {
  return (target: object, key?: string | symbol, descriptor?: PropertyDescriptor) => {
    SetMetadata(POLICY_ACTION_KEY, action)(target, key!, descriptor!);
    SetMetadata(POLICY_SUBJECT_KEY, subject)(target, key!, descriptor!);
  };
};
