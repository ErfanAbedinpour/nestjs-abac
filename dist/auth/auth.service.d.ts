import { JwtService } from '@nestjs/jwt';
import { UserService } from '../user/user.service';
import { UserResponseDto } from '../user/dto/user-response.dto';
import { LoginDto } from './dto/login.dto';
import { RegisterDto } from './dto/register.dto';
export declare class AuthService {
    private readonly userService;
    private readonly jwtService;
    constructor(userService: UserService, jwtService: JwtService);
    register(dto: RegisterDto): Promise<{
        user: UserResponseDto;
        accessToken: string;
    }>;
    login(dto: LoginDto): Promise<{
        user: UserResponseDto;
        accessToken: string;
    }>;
    private signToken;
}
