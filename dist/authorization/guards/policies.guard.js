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
exports.PoliciesGuard = void 0;
const common_1 = require("@nestjs/common");
const core_1 = require("@nestjs/core");
const action_enum_1 = require("../../common/enums/action.enum");
const subject_enum_1 = require("../../common/enums/subject.enum");
const ability_factory_1 = require("../ability/ability.factory");
const check_policies_decorator_1 = require("../decorators/check-policies.decorator");
const policy_action_decorator_1 = require("../decorators/policy-action.decorator");
const policy_factory_1 = require("../policies/policy.factory");
const policy_evaluation_service_1 = require("../services/policy-evaluation.service");
const user_service_1 = require("../../user/user.service");
let PoliciesGuard = class PoliciesGuard {
    reflector;
    policyFactory;
    abilityFactory;
    policyEvaluationService;
    userService;
    constructor(reflector, policyFactory, abilityFactory, policyEvaluationService, userService) {
        this.reflector = reflector;
        this.policyFactory = policyFactory;
        this.abilityFactory = abilityFactory;
        this.policyEvaluationService = policyEvaluationService;
        this.userService = userService;
    }
    async canActivate(context) {
        const handlers = this.reflector.getAllAndOverride(check_policies_decorator_1.CHECK_POLICIES_KEY, [context.getHandler(), context.getClass()]) ?? [];
        if (handlers.length === 0) {
            return true;
        }
        const request = context.switchToHttp().getRequest();
        const user = request.user;
        const action = this.reflector.getAllAndOverride(policy_action_decorator_1.POLICY_ACTION_KEY, [
            context.getHandler(),
            context.getClass(),
        ]) ?? action_enum_1.Action.Read;
        const subject = this.reflector.getAllAndOverride(policy_action_decorator_1.POLICY_SUBJECT_KEY, [
            context.getHandler(),
            context.getClass(),
        ]) ?? subject_enum_1.Subject.User;
        const resource = await this.loadResource(request, subject);
        const policyContext = {
            user,
            action,
            subject,
            resource,
            request,
        };
        const ability = this.abilityFactory.createForUser(user);
        const resolvedHandlers = this.policyFactory.resolveHandlers(handlers);
        for (const handler of resolvedHandlers) {
            const allowed = await handler.handle(ability, policyContext);
            if (allowed) {
                return true;
            }
        }
        const dynamicAllowed = await this.policyEvaluationService.evaluateDynamicPolicies(policyContext);
        if (dynamicAllowed) {
            return true;
        }
        throw new common_1.ForbiddenException('Access denied: no policy handler or dynamic rule matched your attributes');
    }
    async loadResource(request, subject) {
        if (subject !== subject_enum_1.Subject.User) {
            return undefined;
        }
        const idParam = request.params.id;
        if (!idParam) {
            return undefined;
        }
        const rawId = Array.isArray(idParam) ? idParam[0] : idParam;
        const id = parseInt(rawId, 10);
        if (Number.isNaN(id)) {
            return undefined;
        }
        try {
            return await this.userService.findById(id);
        }
        catch {
            return undefined;
        }
    }
};
exports.PoliciesGuard = PoliciesGuard;
exports.PoliciesGuard = PoliciesGuard = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [core_1.Reflector,
        policy_factory_1.PolicyFactory,
        ability_factory_1.AbilityFactory,
        policy_evaluation_service_1.PolicyEvaluationService,
        user_service_1.UserService])
], PoliciesGuard);
//# sourceMappingURL=policies.guard.js.map