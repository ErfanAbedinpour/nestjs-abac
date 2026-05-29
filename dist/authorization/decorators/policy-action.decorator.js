"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PolicyAction = exports.POLICY_SUBJECT_KEY = exports.POLICY_ACTION_KEY = void 0;
const common_1 = require("@nestjs/common");
exports.POLICY_ACTION_KEY = 'policy_action';
exports.POLICY_SUBJECT_KEY = 'policy_subject';
const PolicyAction = (action, subject) => {
    return (target, key, descriptor) => {
        (0, common_1.SetMetadata)(exports.POLICY_ACTION_KEY, action)(target, key, descriptor);
        (0, common_1.SetMetadata)(exports.POLICY_SUBJECT_KEY, subject)(target, key, descriptor);
    };
};
exports.PolicyAction = PolicyAction;
//# sourceMappingURL=policy-action.decorator.js.map