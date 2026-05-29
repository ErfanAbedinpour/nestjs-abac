import { Role } from '../../common/enums/role.enum';
import { User } from '../entities/user.entity';
export declare class UserResponseDto {
    id: number;
    name: string;
    email: string;
    role: Role;
    department: string;
    isActive: boolean;
    createdAt: Date;
    static fromEntity(user: User): UserResponseDto;
}
