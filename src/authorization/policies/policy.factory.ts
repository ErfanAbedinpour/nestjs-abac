import { Injectable, Type } from '@nestjs/common';
import { ModuleRef } from '@nestjs/core';
import { AbilityPolicyHandler } from './handlers/ability-policy.handler';
import { DepartmentPolicyHandler } from './handlers/department-policy.handler';
import { OwnershipPolicyHandler } from './handlers/ownership-policy.handler';
import { SuperAdminPolicyHandler } from './handlers/super-admin-policy.handler';
import { IPolicyHandler } from '../interfaces/policy-handler.interface';

export type PolicyHandlerType = Type<IPolicyHandler>;

/**
 * PolicyFactory — resolves handler classes from DI and provides preset groups.
 * Keeps controllers declarative: @CheckPolicies(...PolicyFactory.readUser())
 */
@Injectable()
export class PolicyFactory {
  constructor(private readonly moduleRef: ModuleRef) {}

  resolveHandlers(handlers: PolicyHandlerType[]): IPolicyHandler[] {
    return handlers.map((handlerClass) =>
      this.moduleRef.get(handlerClass, { strict: false }),
    );
  }

  /** Handlers for user read/update/delete — SUPER_ADMIN OR department OR ownership OR ability. */
  userResource(): PolicyHandlerType[] {
    return [
      SuperAdminPolicyHandler,
      DepartmentPolicyHandler,
      OwnershipPolicyHandler,
      AbilityPolicyHandler,
    ];
  }

  /** List users — ability + super admin (ADMIN sees department via service filter). */
  listUsers(): PolicyHandlerType[] {
    return [SuperAdminPolicyHandler, AbilityPolicyHandler];
  }

  /** Policy CRUD — SUPER_ADMIN only. */
  managePolicies(): PolicyHandlerType[] {
    return [SuperAdminPolicyHandler];
  }
}
