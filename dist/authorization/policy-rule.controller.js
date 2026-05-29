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
exports.PolicyRuleController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const action_enum_1 = require("../common/enums/action.enum");
const subject_enum_1 = require("../common/enums/subject.enum");
const delete_response_dto_1 = require("../common/dto/delete-response.dto");
const swagger_config_1 = require("../config/swagger.config");
const check_policies_decorator_1 = require("./decorators/check-policies.decorator");
const policy_action_decorator_1 = require("./decorators/policy-action.decorator");
const create_policy_rule_dto_1 = require("./dto/create-policy-rule.dto");
const policy_rule_response_dto_1 = require("./dto/policy-rule-response.dto");
const update_policy_rule_dto_1 = require("./dto/update-policy-rule.dto");
const policy_handlers_constants_1 = require("./policies/policy-handlers.constants");
const policy_rule_service_1 = require("./services/policy-rule.service");
let PolicyRuleController = class PolicyRuleController {
    policyRuleService;
    constructor(policyRuleService) {
        this.policyRuleService = policyRuleService;
    }
    findAll() {
        return this.policyRuleService.findAll();
    }
    findOne(id) {
        return this.policyRuleService.findOne(id);
    }
    create(dto) {
        return this.policyRuleService.create(dto);
    }
    update(id, dto) {
        return this.policyRuleService.update(id, dto);
    }
    async remove(id) {
        await this.policyRuleService.remove(id);
        return { deleted: true, id };
    }
};
exports.PolicyRuleController = PolicyRuleController;
__decorate([
    (0, common_1.Get)(),
    (0, policy_action_decorator_1.PolicyAction)(action_enum_1.Action.Read, subject_enum_1.Subject.Policy),
    (0, check_policies_decorator_1.CheckPolicies)(...policy_handlers_constants_1.PolicyHandlers.managePolicies),
    (0, swagger_1.ApiOperation)({ summary: 'List all dynamic policy rules' }),
    (0, swagger_1.ApiOkResponse)({ type: policy_rule_response_dto_1.PolicyRuleResponseDto, isArray: true }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], PolicyRuleController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)(':id'),
    (0, policy_action_decorator_1.PolicyAction)(action_enum_1.Action.Read, subject_enum_1.Subject.Policy),
    (0, check_policies_decorator_1.CheckPolicies)(...policy_handlers_constants_1.PolicyHandlers.managePolicies),
    (0, swagger_1.ApiOperation)({ summary: 'Get policy rule by id' }),
    (0, swagger_1.ApiParam)({ name: 'id', type: Number, example: 1 }),
    (0, swagger_1.ApiOkResponse)({ type: policy_rule_response_dto_1.PolicyRuleResponseDto }),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], PolicyRuleController.prototype, "findOne", null);
__decorate([
    (0, common_1.Post)(),
    (0, policy_action_decorator_1.PolicyAction)(action_enum_1.Action.Create, subject_enum_1.Subject.Policy),
    (0, check_policies_decorator_1.CheckPolicies)(...policy_handlers_constants_1.PolicyHandlers.managePolicies),
    (0, swagger_1.ApiOperation)({ summary: 'Create a dynamic ABAC policy rule' }),
    (0, swagger_1.ApiCreatedResponse)({ type: policy_rule_response_dto_1.PolicyRuleResponseDto }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_policy_rule_dto_1.CreatePolicyRuleDto]),
    __metadata("design:returntype", void 0)
], PolicyRuleController.prototype, "create", null);
__decorate([
    (0, common_1.Patch)(':id'),
    (0, policy_action_decorator_1.PolicyAction)(action_enum_1.Action.Update, subject_enum_1.Subject.Policy),
    (0, check_policies_decorator_1.CheckPolicies)(...policy_handlers_constants_1.PolicyHandlers.managePolicies),
    (0, swagger_1.ApiOperation)({ summary: 'Update policy rule' }),
    (0, swagger_1.ApiParam)({ name: 'id', type: Number, example: 1 }),
    (0, swagger_1.ApiOkResponse)({ type: policy_rule_response_dto_1.PolicyRuleResponseDto }),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, update_policy_rule_dto_1.UpdatePolicyRuleDto]),
    __metadata("design:returntype", void 0)
], PolicyRuleController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(':id'),
    (0, policy_action_decorator_1.PolicyAction)(action_enum_1.Action.Delete, subject_enum_1.Subject.Policy),
    (0, check_policies_decorator_1.CheckPolicies)(...policy_handlers_constants_1.PolicyHandlers.managePolicies),
    (0, swagger_1.ApiOperation)({ summary: 'Delete policy rule' }),
    (0, swagger_1.ApiParam)({ name: 'id', type: Number, example: 1 }),
    (0, swagger_1.ApiOkResponse)({ type: delete_response_dto_1.DeleteResponseDto }),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], PolicyRuleController.prototype, "remove", null);
exports.PolicyRuleController = PolicyRuleController = __decorate([
    (0, swagger_1.ApiTags)('policies'),
    (0, swagger_1.ApiBearerAuth)(swagger_config_1.BEARER_SCHEME),
    (0, swagger_1.ApiUnauthorizedResponse)({ description: 'Missing or invalid JWT' }),
    (0, swagger_1.ApiForbiddenResponse)({ description: 'SUPER_ADMIN only' }),
    (0, common_1.Controller)('policies'),
    __metadata("design:paramtypes", [policy_rule_service_1.PolicyRuleService])
], PolicyRuleController);
//# sourceMappingURL=policy-rule.controller.js.map