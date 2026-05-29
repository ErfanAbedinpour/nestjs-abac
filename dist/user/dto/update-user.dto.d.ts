import { Role } from '../../common/enums/role.enum';
export declare class UpdateUserDto {
    name?: string;
    password?: string;
    role?: Role;
    department?: string;
    isActive?: boolean;
}
