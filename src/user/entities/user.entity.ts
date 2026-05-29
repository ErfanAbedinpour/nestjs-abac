import {
  Column,
  CreateDateColumn,
  Entity,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { Role } from '../../common/enums/role.enum';

@Entity('users')
export class User {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column({ unique: true })
  email: string;

  /** Stored hashed — never returned from API responses. */
  @Column()
  password: string;

  @Column({ type: 'varchar' })
  role: Role;

  /** Department attribute — used by ADMIN department-scoped policies. */
  @Column()
  department: string;

  @Column({ default: true })
  isActive: boolean;

  @CreateDateColumn()
  createdAt: Date;
}
