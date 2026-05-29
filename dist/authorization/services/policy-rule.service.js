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
exports.PolicyRuleService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const policy_rule_entity_1 = require("../entities/policy-rule.entity");
let PolicyRuleService = class PolicyRuleService {
    policyRuleRepository;
    constructor(policyRuleRepository) {
        this.policyRuleRepository = policyRuleRepository;
    }
    findAll() {
        return this.policyRuleRepository.find({ order: { id: 'ASC' } });
    }
    async findOne(id) {
        const rule = await this.policyRuleRepository.findOne({ where: { id } });
        if (!rule) {
            throw new common_1.NotFoundException(`Policy rule #${id} not found`);
        }
        return rule;
    }
    create(dto) {
        const rule = this.policyRuleRepository.create(dto);
        return this.policyRuleRepository.save(rule);
    }
    async update(id, dto) {
        const rule = await this.findOne(id);
        Object.assign(rule, dto);
        return this.policyRuleRepository.save(rule);
    }
    async remove(id) {
        const rule = await this.findOne(id);
        await this.policyRuleRepository.remove(rule);
    }
};
exports.PolicyRuleService = PolicyRuleService;
exports.PolicyRuleService = PolicyRuleService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(policy_rule_entity_1.PolicyRule)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], PolicyRuleService);
//# sourceMappingURL=policy-rule.service.js.map