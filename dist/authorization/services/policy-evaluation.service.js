"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PolicyEvaluationService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const policy_rule_entity_1 = require("../entities/policy-rule.entity");
let PolicyEvaluationService = class PolicyEvaluationService {
    policyRuleRepository;
    constructor(policyRuleRepository) {
        this.policyRuleRepository = policyRuleRepository;
    }
    async evaluateDynamicPolicies(context) {
        const rules = await this.policyRuleRepository.find({
            where: { isActive: true, action: context.action, subject: context.subject },
        });
        if (rules.length === 0) {
            return false;
        }
        return rules.some((rule) => this.matchConditions(rule.conditions, context));
    }
    matchConditions(conditions, context) {
        const { user, resource } = context;
        for (const [key, expected] of Object.entries(conditions)) {
            switch (key) {
                case 'role':
                    if (user.role !== expected)
                        return false;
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
                        if (!resource || resource.id !== user.id)
                            return false;
                    }
                    break;
                case 'department':
                    if (user.department !== expected && resource?.department !== expected) {
                        return false;
                    }
                    break;
                case 'resourceActive':
                    if (expected === true && resource && !resource.isActive)
                        return false;
                    break;
                default:
                    break;
            }
        }
        return true;
    }
};
exports.PolicyEvaluationService = PolicyEvaluationService;
exports.PolicyEvaluationService = PolicyEvaluationService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(policy_rule_entity_1.PolicyRule)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], PolicyEvaluationService);
//# sourceMappingURL=policy-evaluation.service.js.map