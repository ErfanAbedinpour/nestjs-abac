"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PolicyHandlers = void 0;
const ability_policy_handler_1 = require("./handlers/ability-policy.handler");
const department_policy_handler_1 = require("./handlers/department-policy.handler");
const ownership_policy_handler_1 = require("./handlers/ownership-policy.handler");
const super_admin_policy_handler_1 = require("./handlers/super-admin-policy.handler");
exports.PolicyHandlers = {
    userResource: [
        super_admin_policy_handler_1.SuperAdminPolicyHandler,
        department_policy_handler_1.DepartmentPolicyHandler,
        ownership_policy_handler_1.OwnershipPolicyHandler,
        ability_policy_handler_1.AbilityPolicyHandler,
    ],
    listUsers: [super_admin_policy_handler_1.SuperAdminPolicyHandler, ability_policy_handler_1.AbilityPolicyHandler],
    managePolicies: [super_admin_policy_handler_1.SuperAdminPolicyHandler],
};
//# sourceMappingURL=policy-handlers.constants.js.map