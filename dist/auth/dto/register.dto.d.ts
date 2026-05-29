import { Role } from '../../common/enums/role.enum';
export declare class RegisterDto {
    name: string;
    email: string;
    password: string;
    department: string;
    role?: Role;
}
