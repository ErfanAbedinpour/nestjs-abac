import { Injectable } from '@nestjs/common';
import { AppAbility } from '../../ability/app-ability';
import { IPolicyHandler } from '../../interfaces/policy-handler.interface';
import { PolicyContext } from '../../interfaces/policy-context.interface';

/**
 * Generic handler — delegates to AppAbility (static rules + dynamic DB policies).
 * Used when any matching rule (static or dynamic) should grant access.
 */
@Injectable()
export class AbilityPolicyHandler implements IPolicyHandler {
  handle(ability: AppAbility, context: PolicyContext): boolean {
    return ability.can(context.action, context.subject, context.resource);
  }
}
