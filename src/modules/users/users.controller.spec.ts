import { Test, TestingModule } from '@nestjs/testing';
import { UsersController } from './users.controller';
import { UsersService } from './users.service';
import { User, UserRole } from '../../entities/user.entity';

describe('UsersController', () => {
  let controller: UsersController;
  let service: UsersService;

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
    validatePassword: jest.fn(),
    getFullName: jest.fn().mockReturnValue('John Doe'),
  } as any;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [UsersController],
      providers: [
        {
          provide: UsersService,
          useValue: {
            create: jest.fn().mockResolvedValue(mockUser),
            findAll: jest.fn().mockResolvedValue([[mockUser], 1]),
            findById: jest.fn().mockResolvedValue(mockUser),
            findOne: jest.fn().mockResolvedValue(mockUser),
            update: jest.fn().mockResolvedValue(mockUser),
            delete: jest.fn().mockResolvedValue(undefined),
            searchUsers: jest.fn().mockResolvedValue([mockUser]),
          },
        },
      ],
    }).compile();

    controller = module.get<UsersController>(UsersController);
    service = module.get<UsersService>(UsersService);
  });

  describe('create', () => {
    it('should create a user', async () => {
      const createUserDto = {
        firstName: 'John',
        lastName: 'Doe',
        email: 'john@example.com',
        password: 'TestPassword123',
      };

      const result = await controller.create(createUserDto);

      expect(result).toEqual(mockUser);
      expect(service.create).toHaveBeenCalledWith(createUserDto);
    });
  });

  describe('findAll', () => {
    it('should return all users with pagination', async () => {
      const result = await controller.findAll('0', '10');

      expect(result.data).toEqual([mockUser]);
      expect(result.total).toBe(1);
      expect(service.findAll).toHaveBeenCalled();
    });
  });

  describe('findOne', () => {
    it('should return a user by id', async () => {
      const result = await controller.findOne(mockUser.id);

      expect(result).toEqual(mockUser);
      expect(service.findById).toHaveBeenCalledWith(mockUser.id);
    });
  });

  describe('update', () => {
    it('should update a user', async () => {
      const updateUserDto = {
        firstName: 'Jane',
      };

      const result = await controller.update(mockUser.id, updateUserDto, mockUser);

      expect(result).toEqual(mockUser);
      expect(service.update).toHaveBeenCalled();
    });
  });

  describe('delete', () => {
    it('should delete a user', async () => {
      await controller.delete(mockUser.id);

      expect(service.delete).toHaveBeenCalledWith(mockUser.id);
    });
  });

  describe('getProfile', () => {
    it('should return current user profile', () => {
      const result = controller.getProfile(mockUser);

      expect(result).toEqual(mockUser);
    });
  });

  describe('searchUsers', () => {
    it('should search users by query', async () => {
      const result = await controller.searchUsers('john');

      expect(result).toEqual([mockUser]);
      expect(service.searchUsers).toHaveBeenCalledWith('john');
    });
  });
});
