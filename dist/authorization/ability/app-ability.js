"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppAbility = void 0;
const action_enum_1 = require("../../common/enums/action.enum");
const role_enum_1 = require("../../common/enums/role.enum");
const subject_enum_1 = require("../../common/enums/subject.enum");
class AppAbility {
    user;
    rules = [];
    constructor(user) {
        this.user = user;
        this.buildRules();
    }
    buildRules() {
        const { role, id, department } = this.user;
        if (role === role_enum_1.Role.SUPER_ADMIN) {
            this.rules.push({
                action: action_enum_1.Action.Manage,
                subject: subject_enum_1.Subject.All,
                conditions: () => true,
            });
            return;
        }
        if (role === role_enum_1.Role.ADMIN) {
            const sameDepartment = (_u, resource) => !!resource && resource.department === department;
            this.rules.push({
                action: [action_enum_1.Action.Read, action_enum_1.Action.Update, action_enum_1.Action.Delete],
                subject: subject_enum_1.Subject.User,
                conditions: sameDepartment,
            }, {
                action: action_enum_1.Action.Read,
                subject: subject_enum_1.Subject.User,
                conditions: (_u, resource) => !resource,
            });
            return;
        }
        const isOwner = (_u, resource) => !!resource && resource.id === id;
        this.rules.push({
            action: [action_enum_1.Action.Read, action_enum_1.Action.Update],
            subject: subject_enum_1.Subject.User,
            conditions: isOwner,
        });
    }
    can(action, subject, resource) {
        if (!this.user.isActive) {
            return false;
        }
        if (resource && !resource.isActive && action !== action_enum_1.Action.Read) {
            return false;
        }
        return this.rules.some((rule) => {
            const actions = Array.isArray(rule.action) ? rule.action : [rule.action];
            const subjects = Array.isArray(rule.subject)
                ? rule.subject
                : [rule.subject];
            const actionMatch = actions.includes(action) ||
                actions.includes(action_enum_1.Action.Manage) ||
                action === action_enum_1.Action.Manage;
            const subjectMatch = subjects.includes(subject) ||
                subjects.includes(subject_enum_1.Subject.All) ||
                subject === subject_enum_1.Subject.All;
            if (!actionMatch || !subjectMatch) {
                return false;
            }
            if (!rule.conditions) {
                return true;
            }
            return rule.conditions(this.user, resource);
        });
    }
}
exports.AppAbility = AppAbility;
//# sourceMappingURL=app-ability.js.map