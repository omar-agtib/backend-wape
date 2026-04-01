import { CreateUserDto } from './create-user.dto';
import { UserRole } from 'src/entities/user.entity';
declare const UpdateUserDto_base: import("@nestjs/common").Type<Partial<CreateUserDto>>;
export declare class UpdateUserDto extends UpdateUserDto_base {
    role?: UserRole;
    status?: string;
}
export {};
