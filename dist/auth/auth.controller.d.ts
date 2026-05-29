import { AuthService } from './auth.service';
import { LoginDto } from './dto/login.dto';
import { RegisterDto } from './dto/register.dto';
export declare class AuthController {
    private readonly authService;
    constructor(authService: AuthService);
    register(dto: RegisterDto): Promise<{
        user: import("../user/dto/user-response.dto").UserResponseDto;
        accessToken: string;
    }>;
    login(dto: LoginDto): Promise<{
        user: import("../user/dto/user-response.dto").UserResponseDto;
        accessToken: string;
    }>;
}
