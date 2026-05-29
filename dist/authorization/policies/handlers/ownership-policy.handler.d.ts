import { AppAbility } from '../../ability/app-ability';
import { IPolicyHandler } from '../../interfaces/policy-handler.interface';
import { PolicyContext } from '../../interfaces/policy-context.interface';
export declare class OwnershipPolicyHandler implements IPolicyHandler {
    handle(ability: AppAbility, context: PolicyContext): boolean;
}
