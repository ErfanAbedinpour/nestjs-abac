import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
} from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiCreatedResponse,
  ApiForbiddenResponse,
  ApiOkResponse,
  ApiOperation,
  ApiParam,
  ApiTags,
  ApiUnauthorizedResponse,
} from '@nestjs/swagger';
import { Action } from '../common/enums/action.enum';
import { Subject } from '../common/enums/subject.enum';
import { DeleteResponseDto } from '../common/dto/delete-response.dto';
import { BEARER_SCHEME } from '../config/swagger.config';
import { CheckPolicies } from './decorators/check-policies.decorator';
import { PolicyAction } from './decorators/policy-action.decorator';
import { CreatePolicyRuleDto } from './dto/create-policy-rule.dto';
import { PolicyRuleResponseDto } from './dto/policy-rule-response.dto';
import { UpdatePolicyRuleDto } from './dto/update-policy-rule.dto';
import { PolicyHandlers } from './policies/policy-handlers.constants';
import { PolicyRuleService } from './services/policy-rule.service';

/**
 * Dynamic policy management — SUPER_ADMIN only.
 * Demonstrates runtime ABAC rule changes without redeploying handlers.
 */
@ApiTags('policies')
@ApiBearerAuth(BEARER_SCHEME)
@ApiUnauthorizedResponse({ description: 'Missing or invalid JWT' })
@ApiForbiddenResponse({ description: 'SUPER_ADMIN only' })
@Controller('policies')
export class PolicyRuleController {
  constructor(private readonly policyRuleService: PolicyRuleService) {}

  @Get()
  @PolicyAction(Action.Read, Subject.Policy)
  @CheckPolicies(...PolicyHandlers.managePolicies)
  @ApiOperation({ summary: 'List all dynamic policy rules' })
  @ApiOkResponse({ type: PolicyRuleResponseDto, isArray: true })
  findAll() {
    return this.policyRuleService.findAll();
  }

  @Get(':id')
  @PolicyAction(Action.Read, Subject.Policy)
  @CheckPolicies(...PolicyHandlers.managePolicies)
  @ApiOperation({ summary: 'Get policy rule by id' })
  @ApiParam({ name: 'id', type: Number, example: 1 })
  @ApiOkResponse({ type: PolicyRuleResponseDto })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.policyRuleService.findOne(id);
  }

  @Post()
  @PolicyAction(Action.Create, Subject.Policy)
  @CheckPolicies(...PolicyHandlers.managePolicies)
  @ApiOperation({ summary: 'Create a dynamic ABAC policy rule' })
  @ApiCreatedResponse({ type: PolicyRuleResponseDto })
  create(@Body() dto: CreatePolicyRuleDto) {
    return this.policyRuleService.create(dto);
  }

  @Patch(':id')
  @PolicyAction(Action.Update, Subject.Policy)
  @CheckPolicies(...PolicyHandlers.managePolicies)
  @ApiOperation({ summary: 'Update policy rule' })
  @ApiParam({ name: 'id', type: Number, example: 1 })
  @ApiOkResponse({ type: PolicyRuleResponseDto })
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdatePolicyRuleDto,
  ) {
    return this.policyRuleService.update(id, dto);
  }

  @Delete(':id')
  @PolicyAction(Action.Delete, Subject.Policy)
  @CheckPolicies(...PolicyHandlers.managePolicies)
  @ApiOperation({ summary: 'Delete policy rule' })
  @ApiParam({ name: 'id', type: Number, example: 1 })
  @ApiOkResponse({ type: DeleteResponseDto })
  async remove(@Param('id', ParseIntPipe) id: number) {
    await this.policyRuleService.remove(id);
    return { deleted: true, id };
  }
}
