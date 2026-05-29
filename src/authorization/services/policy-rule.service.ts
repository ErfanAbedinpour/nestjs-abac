import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreatePolicyRuleDto } from '../dto/create-policy-rule.dto';
import { UpdatePolicyRuleDto } from '../dto/update-policy-rule.dto';
import { PolicyRule } from '../entities/policy-rule.entity';

@Injectable()
export class PolicyRuleService {
  constructor(
    @InjectRepository(PolicyRule)
    private readonly policyRuleRepository: Repository<PolicyRule>,
  ) {}

  findAll(): Promise<PolicyRule[]> {
    return this.policyRuleRepository.find({ order: { id: 'ASC' } });
  }

  async findOne(id: number): Promise<PolicyRule> {
    const rule = await this.policyRuleRepository.findOne({ where: { id } });
    if (!rule) {
      throw new NotFoundException(`Policy rule #${id} not found`);
    }
    return rule;
  }

  create(dto: CreatePolicyRuleDto): Promise<PolicyRule> {
    const rule = this.policyRuleRepository.create(dto);
    return this.policyRuleRepository.save(rule);
  }

  async update(id: number, dto: UpdatePolicyRuleDto): Promise<PolicyRule> {
    const rule = await this.findOne(id);
    Object.assign(rule, dto);
    return this.policyRuleRepository.save(rule);
  }

  async remove(id: number): Promise<void> {
    const rule = await this.findOne(id);
    await this.policyRuleRepository.remove(rule);
  }
}
