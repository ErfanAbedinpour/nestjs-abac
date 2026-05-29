import { AppAbility } from '../ability/app-ability';
import { PolicyContext } from './policy-context.interface';
export interface IPolicyHandler {
    handle(ability: AppAbility, context: PolicyContext): boolean | Promise<boolean>;
}
export type PolicyHandlerCallback = (ability: AppAbility, context: PolicyContext) => boolean | Promise<boolean>;
