import { OnModuleInit } from '@nestjs/common';
import { Repository } from 'typeorm';
import { PolicyRule } from '../authorization/entities/policy-rule.entity';
import { UserService } from '../user/user.service';
export declare class SeedService implements OnModuleInit {
    private readonly userService;
    private readonly policyRuleRepository;
    private readonly logger;
    constructor(userService: UserService, policyRuleRepository: Repository<PolicyRule>);
    onModuleInit(): Promise<void>;
    private seedUsers;
    private seedPolicies;
}
