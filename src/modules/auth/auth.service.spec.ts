import { Test, TestingModule } from '@nestjs/testing';
import { JwtService } from '@nestjs/jwt';
import { AuthService } from './auth.service';
import { UsersService } from '../users/users.service';
import { LoginDto } from './dtos/login.dto';
import { RegisterDto } from './dtos/register.dto';
import { User, UserRole } from '../../entities/user.entity';
import { UnauthorizedException, BadRequestException } from '@nestjs/common';

describe('AuthService', () => {
  let authService: AuthService;
  let usersService: UsersService;
  let jwtService: JwtService;

  const mockUser: User = {
    id: '550e8400-e29b-41d4-a716-446655440000',
    firstName: 'John',
    lastName: 'Doe',
    email: 'john@example.com',
    password: '$2a$10$hashed.password',
    role: UserRole.EMPLOYEE,
    phone: '1234567890',
    avatar: 'https://example.com/avatar.jpg',
    bio: 'Test bio',
    status: 'active',
    lastLogin: new Date(),
    createdAt: new Date(),
    updatedAt: new Date(),
    projectsCreated: [],
    projectsAssigned: [],
    tasksAssigned: [],
    personnelAssignments: [],
    invoicesCreated: [],
    validatePassword: jest.fn().mockResolvedValue(true),
    getFullName: jest.fn().mockReturnValue('John Doe'),
  } as any;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        AuthService,
        {
          provide: UsersService,
          useValue: {
            create: jest.fn(),
            findByEmail: jest.fn(),
            findById: jest.fn(),
            updateLastLogin: jest.fn(),
          },
        },
        {
          provide: JwtService,
          useValue: {
            sign: jest.fn().mockReturnValue('mock-jwt-token'),
            verify: jest.fn(),
          },
        },
      ],
    }).compile();

    authService = module.get<AuthService>(AuthService);
    usersService = module.get<UsersService>(UsersService);
    jwtService = module.get<JwtService>(JwtService);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('register', () => {
    it('should successfully register a new user', async () => {
      const registerDto: RegisterDto = {
        firstName: 'John',
        lastName: 'Doe',
        email: 'john@example.com',
        password: 'TestPassword123',
        confirmPassword: 'TestPassword123',
      };

      jest.spyOn(usersService, 'create').mockResolvedValue(mockUser);
      jest.spyOn(usersService, 'updateLastLogin').mockResolvedValue(undefined);
      jest.spyOn(jwtService, 'sign').mockReturnValue('mock-token');

      const result = await authService.register(registerDto);

      expect(result).toBeDefined();
      expect(result.user).toEqual({
        id: mockUser.id,
        email: mockUser.email,
        firstName: mockUser.firstName,
        lastName: mockUser.lastName,
        role: mockUser.role,
      });
      expect(usersService.create).toHaveBeenCalledWith(expect.objectContaining({ email: registerDto.email }));
      expect(usersService.updateLastLogin).toHaveBeenCalledWith(mockUser.id);
    });

    it('should throw error if passwords do not match', async () => {
      const registerDto: RegisterDto = {
        firstName: 'John',
        lastName: 'Doe',
        email: 'john@example.com',
        password: 'TestPassword123',
        confirmPassword: 'DifferentPassword123',
      };

      await expect(authService.register(registerDto)).rejects.toThrow(BadRequestException);
    });
  });

  describe('login', () => {
    it('should successfully login a user', async () => {
      const loginDto: LoginDto = {
        email: 'john@example.com',
        password: 'TestPassword123',
      };

      jest.spyOn(usersService, 'findByEmail').mockResolvedValue(mockUser);
      jest.spyOn(usersService, 'updateLastLogin').mockResolvedValue(undefined);
      jest.spyOn(jwtService, 'sign').mockReturnValue('mock-token');

      const result = await authService.login(loginDto);

      expect(result).toBeDefined();
      expect(result.accessToken).toBe('mock-token');
      expect(result.tokenType).toBe('Bearer');
      expect(usersService.findByEmail).toHaveBeenCalledWith(loginDto.email);
      expect(usersService.updateLastLogin).toHaveBeenCalledWith(mockUser.id);
    });

    it('should throw UnauthorizedException if user not found', async () => {
      const loginDto: LoginDto = {
        email: 'nonexistent@example.com',
        password: 'TestPassword123',
      };

      jest.spyOn(usersService, 'findByEmail').mockResolvedValue(null);

      await expect(authService.login(loginDto)).rejects.toThrow(UnauthorizedException);
    });

    it('should throw UnauthorizedException if password is invalid', async () => {
      const loginDto: LoginDto = {
        email: 'john@example.com',
        password: 'WrongPassword',
      };

      const userWithInvalidPassword = { ...mockUser };
      jest.spyOn(usersService, 'findByEmail').mockResolvedValue(userWithInvalidPassword);
      jest.spyOn(userWithInvalidPassword, 'validatePassword').mockResolvedValue(false);

      await expect(authService.login(loginDto)).rejects.toThrow(UnauthorizedException);
    });
  });

  describe('validateToken', () => {
    it('should validate a valid token', async () => {
      const token = 'valid-token';
      const decoded = { email: 'john@example.com', sub: mockUser.id };

      jest.spyOn(jwtService, 'verify').mockReturnValue(decoded);

      const result = await authService.validateToken(token);

      expect(result).toEqual(decoded);
      expect(jwtService.verify).toHaveBeenCalledWith(token);
    });

    it('should throw UnauthorizedException for invalid token', async () => {
      const token = 'invalid-token';

      jest.spyOn(jwtService, 'verify').mockImplementation(() => {
        throw new Error('Invalid token');
      });

      await expect(authService.validateToken(token)).rejects.toThrow(UnauthorizedException);
    });
  });

  describe('refreshToken', () => {
    it('should refresh a valid refresh token', async () => {
      const refreshToken = 'valid-refresh-token';
      const decoded = { email: 'john@example.com', sub: mockUser.id };

      jest.spyOn(jwtService, 'verify').mockReturnValue(decoded);
      jest.spyOn(usersService, 'findById').mockResolvedValue(mockUser);
      jest.spyOn(jwtService, 'sign').mockReturnValue('new-access-token');

      const result = await authService.refreshToken(refreshToken);

      expect(result).toBeDefined();
      expect(result.accessToken).toBe('new-access-token');
      expect(usersService.findById).toHaveBeenCalledWith(decoded.sub);
    });

    it('should throw error if user not found when refreshing', async () => {
      const refreshToken = 'valid-refresh-token';
      const decoded = { email: 'john@example.com', sub: 'nonexistent-id' };

      jest.spyOn(jwtService, 'verify').mockReturnValue(decoded);
      jest.spyOn(usersService, 'findById').mockResolvedValue(null);

      await expect(authService.refreshToken(refreshToken)).rejects.toThrow(UnauthorizedException);
    });

    it('should throw error for invalid refresh token', async () => {
      const refreshToken = 'invalid-refresh-token';

      jest.spyOn(jwtService, 'verify').mockImplementation(() => {
        throw new Error('Invalid token');
      });

      await expect(authService.refreshToken(refreshToken)).rejects.toThrow(UnauthorizedException);
    });
  });

  describe('logout', () => {
    it('should return success message', async () => {
      const result = await authService.logout();

      expect(result).toEqual({ message: 'Logged out successfully' });
    });
  });
});
