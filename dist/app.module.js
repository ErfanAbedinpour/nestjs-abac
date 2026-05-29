"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppModule = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const core_1 = require("@nestjs/core");
const typeorm_1 = require("@nestjs/typeorm");
const auth_module_1 = require("./auth/auth.module");
const jwt_auth_guard_1 = require("./auth/guards/jwt-auth.guard");
const authorization_module_1 = require("./authorization/authorization.module");
const policy_rule_entity_1 = require("./authorization/entities/policy-rule.entity");
const policies_guard_1 = require("./authorization/guards/policies.guard");
const database_module_1 = require("./database/database.module");
const user_entity_1 = require("./user/entities/user.entity");
const user_module_1 = require("./user/user.module");
let AppModule = class AppModule {
};
exports.AppModule = AppModule;
exports.AppModule = AppModule = __decorate([
    (0, common_1.Module)({
        imports: [
            config_1.ConfigModule.forRoot({ isGlobal: true }),
            typeorm_1.TypeOrmModule.forRoot({
                type: 'sqlite',
                database: process.env.DATABASE_PATH ?? 'data/abac.sqlite',
                entities: [user_entity_1.User, policy_rule_entity_1.PolicyRule],
                synchronize: true,
            }),
            user_module_1.UserModule,
            auth_module_1.AuthModule,
            authorization_module_1.AuthorizationModule,
            database_module_1.DatabaseModule,
        ],
        providers: [
            { provide: core_1.APP_GUARD, useClass: jwt_auth_guard_1.JwtAuthGuard },
            { provide: core_1.APP_GUARD, useClass: policies_guard_1.PoliciesGuard },
        ],
    })
], AppModule);
//# sourceMappingURL=app.module.js.map