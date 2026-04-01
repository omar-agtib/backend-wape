import { Repository } from 'typeorm';
import { User, UserRole } from 'src/entities/user.entity';
import { CreateUserDto } from './dtos/create-user.dto';
import { UpdateUserDto } from './dtos/update-user.dto';
export declare class UsersService {
    private readonly usersRepository;
    constructor(usersRepository: Repository<User>);
    create(createUserDto: CreateUserDto): Promise<User>;
    findAll(skip?: number, take?: number, search?: string): Promise<[User[], number]>;
    findById(id: string): Promise<User>;
    findByEmail(email: string): Promise<User | null>;
    update(id: string, updateUserDto: UpdateUserDto): Promise<User>;
    delete(id: string): Promise<void>;
    updateLastLogin(userId: string): Promise<void>;
    changePassword(userId: string, oldPassword: string, newPassword: string): Promise<void>;
    findByRole(role: UserRole, skip?: number, take?: number): Promise<[User[], number]>;
    searchUsers(query: string, limit?: number): Promise<User[]>;
}
