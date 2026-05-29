import { Role } from '../../common/enums/role.enum';
export declare class User {
    id: number;
    name: string;
    email: string;
    password: string;
    role: Role;
    department: string;
    isActive: boolean;
    createdAt: Date;
}
