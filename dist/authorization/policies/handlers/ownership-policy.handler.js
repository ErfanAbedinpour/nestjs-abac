"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.OwnershipPolicyHandler = void 0;
const common_1 = require("@nestjs/common");
const role_enum_1 = require("../../../common/enums/role.enum");
let OwnershipPolicyHandler = class OwnershipPolicyHandler {
    handle(ability, context) {
        if (context.user.role !== role_enum_1.Role.USER) {
            return false;
        }
        return ability.can(context.action, context.subject, context.resource);
    }
};
exports.OwnershipPolicyHandler = OwnershipPolicyHandler;
exports.OwnershipPolicyHandler = OwnershipPolicyHandler = __decorate([
    (0, common_1.Injectable)()
], OwnershipPolicyHandler);
//# sourceMappingURL=ownership-policy.handler.js.map