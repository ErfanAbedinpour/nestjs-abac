import { CreatePolicyRuleDto } from './dto/create-policy-rule.dto';
import { UpdatePolicyRuleDto } from './dto/update-policy-rule.dto';
import { PolicyRuleService } from './services/policy-rule.service';
export declare class PolicyRuleController {
    private readonly policyRuleService;
    constructor(policyRuleService: PolicyRuleService);
    findAll(): Promise<import("./entities/policy-rule.entity").PolicyRule[]>;
    findOne(id: number): Promise<import("./entities/policy-rule.entity").PolicyRule>;
    create(dto: CreatePolicyRuleDto): Promise<import("./entities/policy-rule.entity").PolicyRule>;
    update(id: number, dto: UpdatePolicyRuleDto): Promise<import("./entities/policy-rule.entity").PolicyRule>;
    remove(id: number): Promise<{
        deleted: boolean;
        id: number;
    }>;
}
