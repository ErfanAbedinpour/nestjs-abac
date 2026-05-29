import { Injectable } from '@nestjs/common';
import { Role } from '../../../common/enums/role.enum';
import { AppAbility } from '../../ability/app-ability';
import { IPolicyHandler } from '../../interfaces/policy-handler.interface';
import { PolicyContext } from '../../interfaces/policy-context.interface';

/**
 * Department-scoped handler for ADMIN.
 * ABAC: role=ADMIN AND actor.department === resource.department
 */
@Injectable()
export class DepartmentPolicyHandler implements IPolicyHandler {
  handle(ability: AppAbility, context: PolicyContext): boolean {
    if (context.user.role !== Role.ADMIN) {
      return false;
    }
    return ability.can(context.action, context.subject, context.resource);
  }
}
