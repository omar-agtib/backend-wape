import { Test, TestingModule } from '@nestjs/testing';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import { LoginDto } from './dtos/login.dto';
import { RegisterDto } from './dtos/register.dto';
import { User, UserRole } from '../../entities/user.entity';

describe('AuthController', () => {
  let controller: AuthController;
  let service: AuthService;

  const mockAuthResponse = {
    accessToken: 'mock-access-token',
    refreshToken: 'mock-refresh-token',
    tokenType: 'Bearer',
    expiresIn: 86400,
    user: {
      id: '550e8400-e29b-41d4-a716-446655440000',
      email: 'john@example.com',
      firstName: 'John',
      lastName: 'Doe',
      role: UserRole.EMPLOYEE,
    },
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [AuthController],
      providers: [
        {
          provide: AuthService,
          useValue: {
            register: jest.fn().mockResolvedValue(mockAuthResponse),
            login: jest.fn().mockResolvedValue(mockAuthResponse),
            refreshToken: jest.fn().mockResolvedValue(mockAuthResponse),
            logout: jest.fn().mockResolvedValue({ message: 'Logged out successfully' }),
            validateToken: jest.fn().mockResolvedValue({ valid: true }),
          },
        },
      ],
    }).compile();

    controller = module.get<AuthController>(AuthController);
    service = module.get<AuthService>(AuthService);
  });

  describe('register', () => {
    it('should register a user and return auth response', async () => {
      const registerDto: RegisterDto = {
        firstName: 'John',
        lastName: 'Doe',
        email: 'john@example.com',
        password: 'TestPassword123',
        confirmPassword: 'TestPassword123',
      };

      const result = await controller.register(registerDto);

      expect(result).toEqual(mockAuthResponse);
      expect(service.register).toHaveBeenCalledWith(registerDto);
    });
  });

  describe('login', () => {
    it('should login user and return auth response', async () => {
      const loginDto: LoginDto = {
        email: 'john@example.com',
        password: 'TestPassword123',
      };

      const result = await controller.login(loginDto);

      expect(result).toEqual(mockAuthResponse);
      expect(service.login).toHaveBeenCalledWith(loginDto);
    });
  });

  describe('refreshToken', () => {
    it('should refresh token and return new auth response', async () => {
      const body = { refreshToken: 'mock-refresh-token' };

      const result = await controller.refreshToken(body);

      expect(result).toEqual(mockAuthResponse);
      expect(service.refreshToken).toHaveBeenCalledWith(body.refreshToken);
    });
  });

  describe('logout', () => {
    it('should logout user', async () => {
      const mockUser = { id: '550e8400-e29b-41d4-a716-446655440000' } as User;

      const result = await controller.logout(mockUser);

      expect(result).toEqual({ message: 'Logged out successfully' });
      expect(service.logout).toHaveBeenCalled();
    });
  });

  describe('validateToken', () => {
    it('should validate token and return user info', async () => {
      const mockUser = { id: '550e8400-e29b-41d4-a716-446655440000' } as User;

      const result = controller.validateToken(mockUser);

      expect(result).toEqual({ valid: true, user: mockUser });
    });
  });
});
