import { PolicyHandlerType } from '../policies/policy.factory';
export declare const CHECK_POLICIES_KEY = "check_policies";
export declare const CheckPolicies: (...handlers: PolicyHandlerType[]) => import("@nestjs/common").CustomDecorator<string>;
