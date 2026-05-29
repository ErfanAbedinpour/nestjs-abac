import { AppAbility } from '../../ability/app-ability';
import { IPolicyHandler } from '../../interfaces/policy-handler.interface';
import { PolicyContext } from '../../interfaces/policy-context.interface';
export declare class SuperAdminPolicyHandler implements IPolicyHandler {
    handle(_ability: AppAbility, context: PolicyContext): boolean;
}
