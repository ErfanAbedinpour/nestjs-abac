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
exports.PolicyRuleResponseDto = void 0;
const swagger_1 = require("@nestjs/swagger");
const action_enum_1 = require("../../common/enums/action.enum");
const subject_enum_1 = require("../../common/enums/subject.enum");
class PolicyRuleResponseDto {
    id;
    name;
    action;
    subject;
    conditions;
    isActive;
    createdAt;
    updatedAt;
}
exports.PolicyRuleResponseDto = PolicyRuleResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({ example: 1 }),
    __metadata("design:type", Number)
], PolicyRuleResponseDto.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'Admin read same department' }),
    __metadata("design:type", String)
], PolicyRuleResponseDto.prototype, "name", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ enum: action_enum_1.Action }),
    __metadata("design:type", String)
], PolicyRuleResponseDto.prototype, "action", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ enum: subject_enum_1.Subject }),
    __metadata("design:type", String)
], PolicyRuleResponseDto.prototype, "subject", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: { role: 'ADMIN', sameDepartment: true } }),
    __metadata("design:type", Object)
], PolicyRuleResponseDto.prototype, "conditions", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: true }),
    __metadata("design:type", Boolean)
], PolicyRuleResponseDto.prototype, "isActive", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", Date)
], PolicyRuleResponseDto.prototype, "createdAt", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", Date)
], PolicyRuleResponseDto.prototype, "updatedAt", void 0);
//# sourceMappingURL=policy-rule-response.dto.js.map