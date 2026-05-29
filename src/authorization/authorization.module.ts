import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UserModule } from '../user/user.module';
import { AbilityFactory } from './ability/ability.factory';
import { PolicyRule } from './entities/policy-rule.entity';
import { PoliciesGuard } from './guards/policies.guard';
import { AbilityPolicyHandler } from './policies/handlers/ability-policy.handler';
import { DepartmentPolicyHandler } from './policies/handlers/department-policy.handler';
import { OwnershipPolicyHandler } from './policies/handlers/ownership-policy.handler';
import { SuperAdminPolicyHandler } from './policies/handlers/super-admin-policy.handler';
import { PolicyFactory } from './policies/policy.factory';
import { PolicyRuleController } from './policy-rule.controller';
import { PolicyEvaluationService } from './services/policy-evaluation.service';
import { PolicyRuleService } from './services/policy-rule.service';

@Module({
  imports: [TypeOrmModule.forFeature([PolicyRule]), UserModule],
  controllers: [PolicyRuleController],
  providers: [
    AbilityFactory,
    PolicyFactory,
    PolicyEvaluationService,
    PolicyRuleService,
    PoliciesGuard,
    SuperAdminPolicyHandler,
    DepartmentPolicyHandler,
    OwnershipPolicyHandler,
    AbilityPolicyHandler,
  ],
  exports: [
    AbilityFactory,
    PolicyFactory,
    PoliciesGuard,
    PolicyEvaluationService,
    PolicyRuleService,
  ],
})
export class AuthorizationModule {}
