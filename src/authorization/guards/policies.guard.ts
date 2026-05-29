import {
  CanActivate,
  ExecutionContext,
  ForbiddenException,
  Injectable,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { Request } from 'express';
import { Action } from '../../common/enums/action.enum';
import { Subject } from '../../common/enums/subject.enum';
import { AuthenticatedUser } from '../../common/types/authenticated-user.type';
import { AbilityFactory } from '../ability/ability.factory';
import { CHECK_POLICIES_KEY } from '../decorators/check-policies.decorator';
import {
  POLICY_ACTION_KEY,
  POLICY_SUBJECT_KEY,
} from '../decorators/policy-action.decorator';
import { PolicyContext } from '../interfaces/policy-context.interface';
import { PolicyFactory, PolicyHandlerType } from '../policies/policy.factory';
import { PolicyEvaluationService } from '../services/policy-evaluation.service';
import { UserService } from '../../user/user.service';

/**
 * PoliciesGuard — ABAC enforcement point (runs AFTER JwtAuthGuard).
 *
 * Flow:
 * 1. Read @CheckPolicies() handler list from route metadata
 * 2. Build PolicyContext (user attributes + action + loaded resource)
 * 3. Create AppAbility from AbilityFactory
 * 4. Run each PolicyHandler until one returns true
 * 5. Fall back to dynamic DB policy evaluation
 *
 * Why separate from JwtAuthGuard?
 * - Authentication (who you are) ≠ Authorization (what you may do)
 */
@Injectable()
export class PoliciesGuard implements CanActivate {
  constructor(
    private readonly reflector: Reflector,
    private readonly policyFactory: PolicyFactory,
    private readonly abilityFactory: AbilityFactory,
    private readonly policyEvaluationService: PolicyEvaluationService,
    private readonly userService: UserService,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const handlers =
      this.reflector.getAllAndOverride<PolicyHandlerType[]>(
        CHECK_POLICIES_KEY,
        [context.getHandler(), context.getClass()],
      ) ?? [];

    if (handlers.length === 0) {
      return true;
    }

    const request = context.switchToHttp().getRequest<Request>();
    const user = request.user as AuthenticatedUser;

    const action =
      this.reflector.getAllAndOverride<Action>(POLICY_ACTION_KEY, [
        context.getHandler(),
        context.getClass(),
      ]) ?? Action.Read;

    const subject =
      this.reflector.getAllAndOverride<Subject>(POLICY_SUBJECT_KEY, [
        context.getHandler(),
        context.getClass(),
      ]) ?? Subject.User;

    const resource = await this.loadResource(request, subject);

    const policyContext: PolicyContext = {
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

    const dynamicAllowed =
      await this.policyEvaluationService.evaluateDynamicPolicies(policyContext);
    if (dynamicAllowed) {
      return true;
    }

    throw new ForbiddenException(
      'Access denied: no policy handler or dynamic rule matched your attributes',
    );
  }

  private async loadResource(
    request: Request,
    subject: Subject,
  ): Promise<import('../../user/entities/user.entity').User | undefined> {
    if (subject !== Subject.User) {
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
    } catch {
      return undefined;
    }
  }
}
