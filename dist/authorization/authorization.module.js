"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthorizationModule = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const user_module_1 = require("../user/user.module");
const ability_factory_1 = require("./ability/ability.factory");
const policy_rule_entity_1 = require("./entities/policy-rule.entity");
const policies_guard_1 = require("./guards/policies.guard");
const ability_policy_handler_1 = require("./policies/handlers/ability-policy.handler");
const department_policy_handler_1 = require("./policies/handlers/department-policy.handler");
const ownership_policy_handler_1 = require("./policies/handlers/ownership-policy.handler");
const super_admin_policy_handler_1 = require("./policies/handlers/super-admin-policy.handler");
const policy_factory_1 = require("./policies/policy.factory");
const policy_rule_controller_1 = require("./policy-rule.controller");
const policy_evaluation_service_1 = require("./services/policy-evaluation.service");
const policy_rule_service_1 = require("./services/policy-rule.service");
let AuthorizationModule = class AuthorizationModule {
};
exports.AuthorizationModule = AuthorizationModule;
exports.AuthorizationModule = AuthorizationModule = __decorate([
    (0, common_1.Module)({
        imports: [typeorm_1.TypeOrmModule.forFeature([policy_rule_entity_1.PolicyRule]), user_module_1.UserModule],
        controllers: [policy_rule_controller_1.PolicyRuleController],
        providers: [
            ability_factory_1.AbilityFactory,
            policy_factory_1.PolicyFactory,
            policy_evaluation_service_1.PolicyEvaluationService,
            policy_rule_service_1.PolicyRuleService,
            policies_guard_1.PoliciesGuard,
            super_admin_policy_handler_1.SuperAdminPolicyHandler,
            department_policy_handler_1.DepartmentPolicyHandler,
            ownership_policy_handler_1.OwnershipPolicyHandler,
            ability_policy_handler_1.AbilityPolicyHandler,
        ],
        exports: [
            ability_factory_1.AbilityFactory,
            policy_factory_1.PolicyFactory,
            policies_guard_1.PoliciesGuard,
            policy_evaluation_service_1.PolicyEvaluationService,
            policy_rule_service_1.PolicyRuleService,
        ],
    })
], AuthorizationModule);
//# sourceMappingURL=authorization.module.js.map