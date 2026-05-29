import { Action } from '../../common/enums/action.enum';
import { Role } from '../../common/enums/role.enum';
import { Subject } from '../../common/enums/subject.enum';
import { AuthenticatedUser } from '../../common/types/authenticated-user.type';
import { User } from '../../user/entities/user.entity';

interface AbilityRule {
  action: Action | Action[];
  subject: Subject | Subject[];
  /** Attribute conditions that must match the resource. */
  conditions?: (user: AuthenticatedUser, resource?: User) => boolean;
  /** Unconditional allow (e.g. SUPER_ADMIN). */
  inverted?: boolean;
}

/**
 * Ability — central ABAC decision object built from user attributes.
 *
 * RBAC: "ADMIN role → can delete users"
 * ABAC:  "ADMIN role AND target.department === actor.department AND target.isActive"
 *
 * Policy handlers call ability.can() instead of hard-coding role checks in controllers.
 */
export class AppAbility {
  private readonly rules: AbilityRule[] = [];

  constructor(private readonly user: AuthenticatedUser) {
    this.buildRules();
  }

  private buildRules(): void {
    const { role, id, department } = this.user;

    if (role === Role.SUPER_ADMIN) {
      this.rules.push({
        action: Action.Manage,
        subject: Subject.All,
        conditions: () => true,
      });
      return;
    }

    if (role === Role.ADMIN) {
      const sameDepartment = (_u: AuthenticatedUser, resource?: User) =>
        !!resource && resource.department === department;

      this.rules.push(
        {
          action: [Action.Read, Action.Update, Action.Delete],
          subject: Subject.User,
          conditions: sameDepartment,
        },
        {
          action: Action.Read,
          subject: Subject.User,
          conditions: (_u, resource) => !resource,
        },
      );
      return;
    }

    // USER — ownership-based access only
    const isOwner = (_u: AuthenticatedUser, resource?: User) =>
      !!resource && resource.id === id;

    // USER: no list-all; only own resource by id
    this.rules.push({
      action: [Action.Read, Action.Update],
      subject: Subject.User,
      conditions: isOwner,
    });
  }

  /**
   * Evaluate whether the authenticated user may perform `action` on `subject`
   * given optional `resource` attributes.
   */
  can(action: Action, subject: Subject, resource?: User): boolean {
    if (!this.user.isActive) {
      return false;
    }

    if (resource && !resource.isActive && action !== Action.Read) {
      return false;
    }

    return this.rules.some((rule) => {
      const actions = Array.isArray(rule.action) ? rule.action : [rule.action];
      const subjects = Array.isArray(rule.subject)
        ? rule.subject
        : [rule.subject];

      const actionMatch =
        actions.includes(action) ||
        actions.includes(Action.Manage) ||
        action === Action.Manage;
      const subjectMatch =
        subjects.includes(subject) ||
        subjects.includes(Subject.All) ||
        subject === Subject.All;

      if (!actionMatch || !subjectMatch) {
        return false;
      }

      if (!rule.conditions) {
        return true;
      }

      return rule.conditions(this.user, resource);
    });
  }
}
