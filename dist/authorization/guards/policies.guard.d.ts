import { CanActivate, ExecutionContext } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { AbilityFactory } from '../ability/ability.factory';
import { PolicyFactory } from '../policies/policy.factory';
import { PolicyEvaluationService } from '../services/policy-evaluation.service';
import { UserService } from '../../user/user.service';
export declare class PoliciesGuard implements CanActivate {
    private readonly reflector;
    private readonly policyFactory;
    private readonly abilityFactory;
    private readonly policyEvaluationService;
    private readonly userService;
    constructor(reflector: Reflector, policyFactory: PolicyFactory, abilityFactory: AbilityFactory, policyEvaluationService: PolicyEvaluationService, userService: UserService);
    canActivate(context: ExecutionContext): Promise<boolean>;
    private loadResource;
}
