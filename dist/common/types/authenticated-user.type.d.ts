import { Role } from '../enums/role.enum';
export declare class AuthenticatedUser {
    id: number;
    email: string;
    role: Role;
    department: string;
    isActive: boolean;
}
