import {
  Column,
  CreateDateColumn,
  Entity,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { Action } from '../../common/enums/action.enum';
import { Subject } from '../../common/enums/subject.enum';

/**
 * Persisted policy rules — SUPER_ADMIN can add runtime rules without redeploying.
 * Conditions are JSON attribute matchers evaluated alongside static handlers.
 */
@Entity('policy_rules')
export class PolicyRule {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column({ type: 'varchar' })
  action: Action;

  @Column({ type: 'varchar' })
  subject: Subject;

  /**
   * JSON conditions, e.g.:
   * { "role": "ADMIN", "sameDepartment": true }
   * { "role": "USER", "isOwner": true }
   */
  @Column({ type: 'simple-json' })
  conditions: Record<string, unknown>;

  @Column({ default: true })
  isActive: boolean;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
