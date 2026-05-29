import { AppAbility } from '../ability/app-ability';
import { PolicyContext } from './policy-context.interface';

/**
 * Policy Handler pattern — each handler encapsulates one attribute-based rule.
 * Controllers declare WHICH handlers apply via @CheckPolicies(); guards run them.
 */
export interface IPolicyHandler {
  handle(ability: AppAbility, context: PolicyContext): boolean | Promise<boolean>;
}

export type PolicyHandlerCallback = (
  ability: AppAbility,
  context: PolicyContext,
) => boolean | Promise<boolean>;
