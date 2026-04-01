import { AuthService } from './auth.service';
import { LoginDto } from './dtos/login.dto';
import { RegisterDto } from './dtos/register.dto';
import { AuthResponseDto } from './dtos/auth-response.dto';
import { User } from 'src/entities/user.entity';
export declare class AuthController {
    private readonly authService;
    constructor(authService: AuthService);
    register(registerDto: RegisterDto): Promise<AuthResponseDto>;
    login(loginDto: LoginDto): Promise<AuthResponseDto>;
    refreshToken(body: {
        refreshToken: string;
    }): Promise<AuthResponseDto>;
    logout(user: User): Promise<{
        message: string;
    }>;
    validateToken(user: User): {
        valid: boolean;
        user: User;
    };
}
