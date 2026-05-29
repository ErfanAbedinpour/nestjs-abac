import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';
import { Role } from '../common/enums/role.enum';
import { AuthenticatedUser } from '../common/types/authenticated-user.type';
import { UpdateUserDto } from './dto/update-user.dto';
import { UserResponseDto } from './dto/user-response.dto';
import { User } from './entities/user.entity';

@Injectable()
export class UserService {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
  ) {}

  async findByEmail(email: string): Promise<User | null> {
    return this.userRepository.findOne({ where: { email } });
  }

  async findById(id: number): Promise<User> {
    const user = await this.userRepository.findOne({ where: { id } });
    if (!user) {
      throw new NotFoundException(`User #${id} not found`);
    }
    return user;
  }

  /**
   * Attribute-based data filtering — even after policy allows "read users",
   * results are scoped by department (ADMIN) or self (USER).
   */
  async findAll(actor: AuthenticatedUser): Promise<UserResponseDto[]> {
    let users: User[];

    if (actor.role === Role.SUPER_ADMIN) {
      users = await this.userRepository.find({ order: { id: 'ASC' } });
    } else if (actor.role === Role.ADMIN) {
      users = await this.userRepository.find({
        where: { department: actor.department },
        order: { id: 'ASC' },
      });
    } else {
      users = await this.userRepository.find({
        where: { id: actor.id },
      });
    }

    return users.map(UserResponseDto.fromEntity);
  }

  async create(data: {
    name: string;
    email: string;
    password: string;
    role: Role;
    department: string;
  }): Promise<User> {
    const existing = await this.findByEmail(data.email);
    if (existing) {
      throw new ConflictException('Email already registered');
    }

    const hashedPassword = await bcrypt.hash(data.password, 10);
    const user = this.userRepository.create({
      ...data,
      password: hashedPassword,
      isActive: true,
    });

    return this.userRepository.save(user);
  }

  async update(
    id: number,
    dto: UpdateUserDto,
    actor: AuthenticatedUser,
  ): Promise<UserResponseDto> {
    const user = await this.findById(id);

    const patch: UpdateUserDto = { ...dto };

    if (patch.password) {
      patch.password = await bcrypt.hash(patch.password, 10);
    }

    if (actor.role !== Role.SUPER_ADMIN) {
      delete patch.role;
      if (actor.role === Role.USER) {
        delete patch.department;
        delete patch.isActive;
      }
    }

    Object.assign(user, patch);
    const saved = await this.userRepository.save(user);
    return UserResponseDto.fromEntity(saved);
  }

  async remove(id: number): Promise<void> {
    const user = await this.findById(id);
    await this.userRepository.remove(user);
  }

  async validatePassword(user: User, plain: string): Promise<boolean> {
    return bcrypt.compare(plain, user.password);
  }
}
