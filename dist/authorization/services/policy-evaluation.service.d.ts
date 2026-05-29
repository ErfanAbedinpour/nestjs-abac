import { Repository } from 'typeorm';
import { PolicyContext } from '../interfaces/policy-context.interface';
import { PolicyRule } from '../entities/policy-rule.entity';
export declare class PolicyEvaluationService {
    private readonly policyRuleRepository;
    constructor(policyRuleRepository: Repository<PolicyRule>);
    evaluateDynamicPolicies(context: PolicyContext): Promise<boolean>;
    private matchConditions;
}
