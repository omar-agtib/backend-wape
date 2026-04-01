import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { UsersService } from '../src/modules/users/users.service';
import { User, UserRole } from '../src/entities/user.entity';
import { BadRequestException, NotFoundException } from '@nestjs/common';

describe('UsersService', () => {
  let service: UsersService;
  let mockRepository: any;

  const mockUser = {
    id: '550e8400-e29b-41d4-a716-446655440000',
    firstName: 'John',
    lastName: 'Doe',
    email: 'john@example.com',
    password: 'hashedPassword',
    role: UserRole.EMPLOYEE,
    phone: '+1234567890',
    avatar: null,
    bio: null,
    status: 'active',
    lastLogin: new Date(),
    createdAt: new Date(),
    updatedAt: new Date(),
    validatePassword: jest.fn(),
    getFullName: jest.fn().mockReturnValue('John Doe'),
  };

  beforeEach(async () => {
    mockRepository = {
      create: jest.fn(),
      save: jest.fn(),
      findOne: jest.fn(),
      find: jest.fn(),
      findAndCount: jest.fn(),
      update: jest.fn(),
      remove: jest.fn(),
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        UsersService,
        {
          provide: getRepositoryToken(User),
          useValue: mockRepository,
        },
      ],
    }).compile();

    service = module.get<UsersService>(UsersService);
  });

  describe('findById', () => {
    it('should return a user when found', async () => {
      mockRepository.findOne.mockResolvedValue(mockUser);

      const result = await service.findById(mockUser.id);

      expect(result).toEqual(mockUser);
      expect(mockRepository.findOne).toHaveBeenCalledWith({
        where: { id: mockUser.id },
      });
    });

    it('should throw NotFoundException when user not found', async () => {
      mockRepository.findOne.mockResolvedValue(null);

      await expect(service.findById('invalid-id')).rejects.toThrow(NotFoundException);
    });
  });

  describe('findByEmail', () => {
    it('should return a user when found', async () => {
      mockRepository.findOne.mockResolvedValue(mockUser);

      const result = await service.findByEmail(mockUser.email);

      expect(result).toEqual(mockUser);
    });

    it('should return null when user not found', async () => {
      mockRepository.findOne.mockResolvedValue(null);

      const result = await service.findByEmail('nonexistent@example.com');

      expect(result).toBeNull();
    });
  });

  describe('create', () => {
    it('should create a new user', async () => {
      const createUserDto = {
        firstName: 'Jane',
        lastName: 'Smith',
        email: 'jane@example.com',
        password: 'Password123!',
      };

      mockRepository.findOne.mockResolvedValue(null);
      mockRepository.create.mockReturnValue({ ...mockUser, ...createUserDto });
      mockRepository.save.mockResolvedValue({ ...mockUser, ...createUserDto });

      const result = await service.create(createUserDto);

      expect(mockRepository.create).toHaveBeenCalled();
      expect(mockRepository.save).toHaveBeenCalled();
    });

    it('should throw BadRequestException if email already exists', async () => {
      const createUserDto = {
        firstName: 'John',
        lastName: 'Doe',
        email: 'john@example.com',
        password: 'Password123!',
      };

      mockRepository.findOne.mockResolvedValue(mockUser);

      await expect(service.create(createUserDto)).rejects.toThrow(BadRequestException);
    });
  });

  describe('update', () => {
    it('should update user information', async () => {
      const updateUserDto = { firstName: 'Johnny' };
      mockRepository.findOne.mockResolvedValue(mockUser);
      mockRepository.save.mockResolvedValue({ ...mockUser, ...updateUserDto });

      const result = await service.update(mockUser.id, updateUserDto);

      expect(mockRepository.save).toHaveBeenCalled();
    });

    it('should throw BadRequestException if new email already in use', async () => {
      const updateUserDto = { email: 'another@example.com' };
      mockRepository.findOne.mockResolvedValueOnce(mockUser).mockResolvedValueOnce(mockUser);

      await expect(service.update(mockUser.id, updateUserDto)).rejects.toThrow(
        BadRequestException,
      );
    });
  });

  describe('delete', () => {
    it('should delete a user', async () => {
      mockRepository.findOne.mockResolvedValue(mockUser);
      mockRepository.remove.mockResolvedValue(mockUser);

      await service.delete(mockUser.id);

      expect(mockRepository.remove).toHaveBeenCalledWith(mockUser);
    });
  });

  describe('changePassword', () => {
    it('should change user password', async () => {
      mockUser.validatePassword = jest.fn().mockResolvedValue(true);
      mockRepository.findOne.mockResolvedValue(mockUser);
      mockRepository.save.mockResolvedValue(mockUser);

      await service.changePassword(mockUser.id, 'oldPassword', 'newPassword');

      expect(mockRepository.save).toHaveBeenCalled();
    });

    it('should throw BadRequestException if current password is incorrect', async () => {
      mockUser.validatePassword = jest.fn().mockResolvedValue(false);
      mockRepository.findOne.mockResolvedValue(mockUser);

      await expect(
        service.changePassword(mockUser.id, 'wrongPassword', 'newPassword'),
      ).rejects.toThrow(BadRequestException);
    });
  });

  describe('findAll', () => {
    it('should return paginated users', async () => {
      mockRepository.findAndCount.mockResolvedValue([[mockUser], 1]);

      const [users, total] = await service.findAll(0, 10);

      expect(users).toEqual([mockUser]);
      expect(total).toBe(1);
      expect(mockRepository.findAndCount).toHaveBeenCalled();
    });

    it('should filter users by search query', async () => {
      mockRepository.findAndCount.mockResolvedValue([[mockUser], 1]);

      const [users] = await service.findAll(0, 10, 'john');

      expect(mockRepository.findAndCount).toHaveBeenCalled();
    });
  });
});
