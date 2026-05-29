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
var SeedService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.SeedService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const role_enum_1 = require("../common/enums/role.enum");
const action_enum_1 = require("../common/enums/action.enum");
const subject_enum_1 = require("../common/enums/subject.enum");
const policy_rule_entity_1 = require("../authorization/entities/policy-rule.entity");
const user_service_1 = require("../user/user.service");
let SeedService = SeedService_1 = class SeedService {
    userService;
    policyRuleRepository;
    logger = new common_1.Logger(SeedService_1.name);
    constructor(userService, policyRuleRepository) {
        this.userService = userService;
        this.policyRuleRepository = policyRuleRepository;
    }
    async onModuleInit() {
        await this.seedUsers();
        await this.seedPolicies();
    }
    async seedUsers() {
        const demos = [
            {
                name: 'Super Admin',
                email: 'super@demo.com',
                password: 'Password123!',
                role: role_enum_1.Role.SUPER_ADMIN,
                department: 'hq',
            },
            {
                name: 'Engineering Admin',
                email: 'admin-eng@demo.com',
                password: 'Password123!',
                role: role_enum_1.Role.ADMIN,
                department: 'engineering',
            },
            {
                name: 'Alice User',
                email: 'alice@demo.com',
                password: 'Password123!',
                role: role_enum_1.Role.USER,
                department: 'engineering',
            },
            {
                name: 'Bob User',
                email: 'bob@demo.com',
                password: 'Password123!',
                role: role_enum_1.Role.USER,
                department: 'sales',
            },
        ];
        for (const demo of demos) {
            const existing = await this.userService.findByEmail(demo.email);
            if (!existing) {
                await this.userService.create(demo);
                this.logger.log(`Seeded user: ${demo.email}`);
            }
        }
    }
    async seedPolicies() {
        const count = await this.policyRuleRepository.count();
        if (count > 0) {
            return;
        }
        await this.policyRuleRepository.save([
            {
                name: 'Admin read same department',
                action: action_enum_1.Action.Read,
                subject: subject_enum_1.Subject.User,
                conditions: { role: role_enum_1.Role.ADMIN, sameDepartment: true },
                isActive: true,
            },
            {
                name: 'User read own profile',
                action: action_enum_1.Action.Read,
                subject: subject_enum_1.Subject.User,
                conditions: { role: role_enum_1.Role.USER, isOwner: true },
                isActive: true,
            },
        ]);
        this.logger.log('Seeded dynamic policy rules');
    }
};
exports.SeedService = SeedService;
exports.SeedService = SeedService = SeedService_1 = __decorate([
    (0, common_1.Injectable)(),
    __param(1, (0, typeorm_1.InjectRepository)(policy_rule_entity_1.PolicyRule)),
    __metadata("design:paramtypes", [user_service_1.UserService,
        typeorm_2.Repository])
], SeedService);
//# sourceMappingURL=seed.service.js.map