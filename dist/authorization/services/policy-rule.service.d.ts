import { Repository } from 'typeorm';
import { CreatePolicyRuleDto } from '../dto/create-policy-rule.dto';
import { UpdatePolicyRuleDto } from '../dto/update-policy-rule.dto';
import { PolicyRule } from '../entities/policy-rule.entity';
export declare class PolicyRuleService {
    private readonly policyRuleRepository;
    constructor(policyRuleRepository: Repository<PolicyRule>);
    findAll(): Promise<PolicyRule[]>;
    findOne(id: number): Promise<PolicyRule>;
    create(dto: CreatePolicyRuleDto): Promise<PolicyRule>;
    update(id: number, dto: UpdatePolicyRuleDto): Promise<PolicyRule>;
    remove(id: number): Promise<void>;
}
