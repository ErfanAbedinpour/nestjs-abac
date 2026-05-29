import { Injectable, Logger, OnModuleInit } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Role } from '../common/enums/role.enum';
import { Action } from '../common/enums/action.enum';
import { Subject } from '../common/enums/subject.enum';
import { PolicyRule } from '../authorization/entities/policy-rule.entity';
import { UserService } from '../user/user.service';

/**
 * Seeds demo users and a sample dynamic policy rule on first boot.
 * Password for all demo users: Password123!
 */
@Injectable()
export class SeedService implements OnModuleInit {
  private readonly logger = new Logger(SeedService.name);

  constructor(
    private readonly userService: UserService,
    @InjectRepository(PolicyRule)
    private readonly policyRuleRepository: Repository<PolicyRule>,
  ) {}

  async onModuleInit(): Promise<void> {
    await this.seedUsers();
    await this.seedPolicies();
  }

  private async seedUsers(): Promise<void> {
    const demos = [
      {
        name: 'Super Admin',
        email: 'super@demo.com',
        password: 'Password123!',
        role: Role.SUPER_ADMIN,
        department: 'hq',
      },
      {
        name: 'Engineering Admin',
        email: 'admin-eng@demo.com',
        password: 'Password123!',
        role: Role.ADMIN,
        department: 'engineering',
      },
      {
        name: 'Alice User',
        email: 'alice@demo.com',
        password: 'Password123!',
        role: Role.USER,
        department: 'engineering',
      },
      {
        name: 'Bob User',
        email: 'bob@demo.com',
        password: 'Password123!',
        role: Role.USER,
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

  private async seedPolicies(): Promise<void> {
    const count = await this.policyRuleRepository.count();
    if (count > 0) {
      return;
    }

    await this.policyRuleRepository.save([
      {
        name: 'Admin read same department',
        action: Action.Read,
        subject: Subject.User,
        conditions: { role: Role.ADMIN, sameDepartment: true },
        isActive: true,
      },
      {
        name: 'User read own profile',
        action: Action.Read,
        subject: Subject.User,
        conditions: { role: Role.USER, isOwner: true },
        isActive: true,
      },
    ]);

    this.logger.log('Seeded dynamic policy rules');
  }
}
