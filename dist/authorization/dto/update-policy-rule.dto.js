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
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdatePolicyRuleDto = void 0;
const swagger_1 = require("@nestjs/swagger");
const class_validator_1 = require("class-validator");
const action_enum_1 = require("../../common/enums/action.enum");
const subject_enum_1 = require("../../common/enums/subject.enum");
class UpdatePolicyRuleDto {
    name;
    action;
    subject;
    conditions;
    isActive;
}
exports.UpdatePolicyRuleDto = UpdatePolicyRuleDto;
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ example: 'Admin read same department' }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], UpdatePolicyRuleDto.prototype, "name", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ enum: action_enum_1.Action }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsEnum)(action_enum_1.Action),
    __metadata("design:type", String)
], UpdatePolicyRuleDto.prototype, "action", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ enum: subject_enum_1.Subject }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsEnum)(subject_enum_1.Subject),
    __metadata("design:type", String)
], UpdatePolicyRuleDto.prototype, "subject", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ example: { role: 'ADMIN', sameDepartment: true } }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsObject)(),
    __metadata("design:type", Object)
], UpdatePolicyRuleDto.prototype, "conditions", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ example: true }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], UpdatePolicyRuleDto.prototype, "isActive", void 0);
//# sourceMappingURL=update-policy-rule.dto.js.map