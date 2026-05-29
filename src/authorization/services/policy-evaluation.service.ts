import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Action } from '../../common/enums/action.enum';
import { Role } from '../../common/enums/role.enum';
import { PolicyContext } from '../interfaces/policy-context.interface';
import { PolicyRule } from '../entities/policy-rule.entity';

/**
 * Evaluates persisted policy rules (dynamic ABAC).
 * SUPER_ADMIN can add rules at runtime; this service matches JSON conditions
 * against the full PolicyContext (user + resource attributes).
 */
@Injectable()
export class PolicyEvaluationService {
  constructor(
    @InjectRepository(PolicyRule)
    private readonly policyRuleRepository: Repository<PolicyRule>,
  ) {}

  async evaluateDynamicPolicies(context: PolicyContext): Promise<boolean> {
    const rules = await this.policyRuleRepository.find({
      where: { isActive: true, action: context.action, subject: context.subject },
    });

    if (rules.length === 0) {
      return false;
    }

    return rules.some((rule) => this.matchConditions(rule.conditions, context));
  }

  private matchConditions(
    conditions: Record<string, unknown>,
    context: PolicyContext,
  ): boolean {
    const { user, resource } = context;

    for (const [key, expected] of Object.entries(conditions)) {
      switch (key) {
        case 'role':
          if (user.role !== expected) return false;
          break;
        case 'sameDepartment':
          if (expected === true) {
            if (!resource || resource.department !== user.department) {
              return false;
            }
          }
          break;
        case 'isOwner':
          if (expected === true) {
            if (!resource || resource.id !== user.id) return false;
          }
          break;
        case 'department':
          if (user.department !== expected && resource?.department !== expected) {
            return false;
          }
          break;
        case 'resourceActive':
          if (expected === true && resource && !resource.isActive) return false;
          break;
        default:
          break;
      }
    }

    return true;
  }
}
