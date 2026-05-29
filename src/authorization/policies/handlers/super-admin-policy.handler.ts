import { Injectable } from '@nestjs/common';
import { Role } from '../../../common/enums/role.enum';
import { AppAbility } from '../../ability/app-ability';
import { IPolicyHandler } from '../../interfaces/policy-handler.interface';
import { PolicyContext } from '../../interfaces/policy-context.interface';

/** SUPER_ADMIN bypasses attribute checks — full access including policy management. */
@Injectable()
export class SuperAdminPolicyHandler implements IPolicyHandler {
  handle(_ability: AppAbility, context: PolicyContext): boolean {
    return context.user.role === Role.SUPER_ADMIN;
  }
}
