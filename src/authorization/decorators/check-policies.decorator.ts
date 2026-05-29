import { SetMetadata } from '@nestjs/common';
import { PolicyHandlerType } from '../policies/policy.factory';

export const CHECK_POLICIES_KEY = 'check_policies';

/**
 * Declares which policy handlers run for a route.
 * Authorization logic stays OUT of controllers — only handler references here.
 *
 * @example
 * @CheckPolicies(...policyFactory.userResource())
 * @Get(':id')
 * findOne() { ... }
 */
export const CheckPolicies = (...handlers: PolicyHandlerType[]) =>
  SetMetadata(CHECK_POLICIES_KEY, handlers);
