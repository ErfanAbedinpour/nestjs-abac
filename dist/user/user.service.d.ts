import { Repository } from 'typeorm';
import { Role } from '../common/enums/role.enum';
import { AuthenticatedUser } from '../common/types/authenticated-user.type';
import { UpdateUserDto } from './dto/update-user.dto';
import { UserResponseDto } from './dto/user-response.dto';
import { User } from './entities/user.entity';
export declare class UserService {
    private readonly userRepository;
    constructor(userRepository: Repository<User>);
    findByEmail(email: string): Promise<User | null>;
    findById(id: number): Promise<User>;
    findAll(actor: AuthenticatedUser): Promise<UserResponseDto[]>;
    create(data: {
        name: string;
        email: string;
        password: string;
        role: Role;
        department: string;
    }): Promise<User>;
    update(id: number, dto: UpdateUserDto, actor: AuthenticatedUser): Promise<UserResponseDto>;
    remove(id: number): Promise<void>;
    validatePassword(user: User, plain: string): Promise<boolean>;
}
