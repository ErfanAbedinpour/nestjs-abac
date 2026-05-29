import {
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { Role } from '../common/enums/role.enum';
import { JwtPayload } from '../common/types/jwt-payload.type';
import { UserService } from '../user/user.service';
import { UserResponseDto } from '../user/dto/user-response.dto';
import { LoginDto } from './dto/login.dto';
import { RegisterDto } from './dto/register.dto';

@Injectable()
export class AuthService {
  constructor(
    private readonly userService: UserService,
    private readonly jwtService: JwtService,
  ) {}

  async register(dto: RegisterDto) {
    const user = await this.userService.create({
      name: dto.name,
      email: dto.email,
      password: dto.password,
      department: dto.department,
      role: dto.role ?? Role.USER,
    });

    return {
      user: UserResponseDto.fromEntity(user),
      accessToken: await this.signToken(user),
    };
  }

  async login(dto: LoginDto) {
    const user = await this.userService.findByEmail(dto.email);
    if (!user || !(await this.userService.validatePassword(user, dto.password))) {
      throw new UnauthorizedException('Invalid credentials');
    }

    if (!user.isActive) {
      throw new UnauthorizedException('Account is deactivated');
    }

    return {
      user: UserResponseDto.fromEntity(user),
      accessToken: await this.signToken(user),
    };
  }

  private signToken(user: {
    id: number;
    email: string;
    role: Role;
    department: string;
  }): Promise<string> {
    const payload: JwtPayload = {
      sub: user.id,
      email: user.email,
      role: user.role,
      department: user.department,
    };
    return this.jwtService.signAsync(payload);
  }
}
