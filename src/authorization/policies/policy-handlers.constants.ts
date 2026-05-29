import { AbilityPolicyHandler } from './handlers/ability-policy.handler';
import { DepartmentPolicyHandler } from './handlers/department-policy.handler';
import { OwnershipPolicyHandler } from './handlers/ownership-policy.handler';
import { SuperAdminPolicyHandler } from './handlers/super-admin-policy.handler';
import { PolicyHandlerType } from './policy.factory';

/** Preset handler groups — use with @CheckPolicies(...PolicyHandlers.userResource). */
export const PolicyHandlers = {
  userResource: [
    SuperAdminPolicyHandler,
    DepartmentPolicyHandler,
    OwnershipPolicyHandler,
    AbilityPolicyHandler,
  ] as PolicyHandlerType[],

  listUsers: [SuperAdminPolicyHandler, AbilityPolicyHandler] as PolicyHandlerType[],

  managePolicies: [SuperAdminPolicyHandler] as PolicyHandlerType[],
};
