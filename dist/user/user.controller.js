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
exports.UserController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const action_enum_1 = require("../common/enums/action.enum");
const subject_enum_1 = require("../common/enums/subject.enum");
const authenticated_user_type_1 = require("../common/types/authenticated-user.type");
const delete_response_dto_1 = require("../common/dto/delete-response.dto");
const swagger_config_1 = require("../config/swagger.config");
const check_policies_decorator_1 = require("../authorization/decorators/check-policies.decorator");
const current_user_decorator_1 = require("../authorization/decorators/current-user.decorator");
const policy_action_decorator_1 = require("../authorization/decorators/policy-action.decorator");
const policy_handlers_constants_1 = require("../authorization/policies/policy-handlers.constants");
const update_user_dto_1 = require("./dto/update-user.dto");
const user_response_dto_1 = require("./dto/user-response.dto");
const user_service_1 = require("./user.service");
let UserController = class UserController {
    userService;
    constructor(userService) {
        this.userService = userService;
    }
    findAll(user) {
        return this.userService.findAll(user);
    }
    async findOne(id) {
        const user = await this.userService.findById(id);
        return user_response_dto_1.UserResponseDto.fromEntity(user);
    }
    update(id, dto, actor) {
        return this.userService.update(id, dto, actor);
    }
    async remove(id) {
        await this.userService.remove(id);
        return { deleted: true, id };
    }
};
exports.UserController = UserController;
__decorate([
    (0, common_1.Get)(),
    (0, policy_action_decorator_1.PolicyAction)(action_enum_1.Action.Read, subject_enum_1.Subject.User),
    (0, check_policies_decorator_1.CheckPolicies)(...policy_handlers_constants_1.PolicyHandlers.listUsers),
    (0, swagger_1.ApiOperation)({
        summary: 'List users (attribute-scoped)',
        description: 'SUPER_ADMIN: all users. ADMIN: same department. USER: own record only.',
    }),
    (0, swagger_1.ApiOkResponse)({ type: user_response_dto_1.UserResponseDto, isArray: true }),
    __param(0, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [authenticated_user_type_1.AuthenticatedUser]),
    __metadata("design:returntype", Promise)
], UserController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)(':id'),
    (0, policy_action_decorator_1.PolicyAction)(action_enum_1.Action.Read, subject_enum_1.Subject.User),
    (0, check_policies_decorator_1.CheckPolicies)(...policy_handlers_constants_1.PolicyHandlers.userResource),
    (0, swagger_1.ApiOperation)({ summary: 'Get user by id (ABAC: ownership / department / super admin)' }),
    (0, swagger_1.ApiParam)({ name: 'id', type: Number, example: 3 }),
    (0, swagger_1.ApiOkResponse)({ type: user_response_dto_1.UserResponseDto }),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], UserController.prototype, "findOne", null);
__decorate([
    (0, common_1.Patch)(':id'),
    (0, policy_action_decorator_1.PolicyAction)(action_enum_1.Action.Update, subject_enum_1.Subject.User),
    (0, check_policies_decorator_1.CheckPolicies)(...policy_handlers_constants_1.PolicyHandlers.userResource),
    (0, swagger_1.ApiOperation)({ summary: 'Update user by id' }),
    (0, swagger_1.ApiParam)({ name: 'id', type: Number, example: 3 }),
    (0, swagger_1.ApiOkResponse)({ type: user_response_dto_1.UserResponseDto }),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, update_user_dto_1.UpdateUserDto,
        authenticated_user_type_1.AuthenticatedUser]),
    __metadata("design:returntype", void 0)
], UserController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(':id'),
    (0, policy_action_decorator_1.PolicyAction)(action_enum_1.Action.Delete, subject_enum_1.Subject.User),
    (0, check_policies_decorator_1.CheckPolicies)(...policy_handlers_constants_1.PolicyHandlers.userResource),
    (0, swagger_1.ApiOperation)({ summary: 'Delete user by id (ADMIN department / SUPER_ADMIN)' }),
    (0, swagger_1.ApiParam)({ name: 'id', type: Number, example: 4 }),
    (0, swagger_1.ApiOkResponse)({ type: delete_response_dto_1.DeleteResponseDto }),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], UserController.prototype, "remove", null);
exports.UserController = UserController = __decorate([
    (0, swagger_1.ApiTags)('users'),
    (0, swagger_1.ApiBearerAuth)(swagger_config_1.BEARER_SCHEME),
    (0, swagger_1.ApiUnauthorizedResponse)({ description: 'Missing or invalid JWT' }),
    (0, swagger_1.ApiForbiddenResponse)({ description: 'ABAC policy denied access' }),
    (0, common_1.Controller)('users'),
    __metadata("design:paramtypes", [user_service_1.UserService])
], UserController);
//# sourceMappingURL=user.controller.js.map