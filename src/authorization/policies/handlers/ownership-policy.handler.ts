import { Injectable } from '@nestjs/common';
import { Role } from '../../../common/enums/role.enum';
import { AppAbility } from '../../ability/app-ability';
import { IPolicyHandler } from '../../interfaces/policy-handler.interface';
import { PolicyContext } from '../../interfaces/policy-context.interface';

/**
 * Ownership handler for USER.
 * ABAC: role=USER AND actor.id === resource.id
 */
@Injectable()
export class OwnershipPolicyHandler implements IPolicyHandler {
  handle(ability: AppAbility, context: PolicyContext): boolean {
    if (context.user.role !== Role.USER) {
      return false;
    }
    return ability.can(context.action, context.subject, context.resource);
  }
}
