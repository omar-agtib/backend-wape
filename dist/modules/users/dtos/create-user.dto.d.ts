import { UserRole } from 'src/entities/user.entity';
export declare class CreateUserDto {
    firstName: string;
    lastName: string;
    email: string;
    password: string;
    role?: UserRole;
    phone?: string;
    avatar?: string;
    bio?: string;
}
