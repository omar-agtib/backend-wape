import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { ProjectsService } from '../src/modules/projects/projects.service';
import { Project, ProjectStatus } from '../src/entities/project.entity';
import { NotFoundException } from '@nestjs/common';

describe('ProjectsService', () => {
  let service: ProjectsService;
  let mockRepository: any;

  const mockProject = {
    id: 'da6d3b91-1bd2-4c5f-96a2-3c2e6d8b5e4f',
    name: 'Q1 Campaign',
    description: 'Launch new marketing campaign',
    status: ProjectStatus.IN_PROGRESS,
    startDate: new Date('2024-01-15'),
    endDate: new Date('2024-03-15'),
    budget: 50000,
    location: 'New York',
    progress: 50,
    tags: ['marketing', 'campaign'],
    createdById: '550e8400-e29b-41d4-a716-446655440000',
    createdAt: new Date(),
    updatedAt: new Date(),
    createdBy: { id: '550e8400-e29b-41d4-a716-446655440000', firstName: 'John' },
    tasks: [],
    articles: [],
    attachments: [],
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
      createQueryBuilder: jest.fn(),
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        ProjectsService,
        {
          provide: getRepositoryToken(Project),
          useValue: mockRepository,
        },
      ],
    }).compile();

    service = module.get<ProjectsService>(ProjectsService);
  });

  describe('create', () => {
    it('should create a new project', async () => {
      const createProjectDto = {
        name: 'Q1 Campaign',
        description: 'Launch new marketing campaign',
        startDate: new Date('2024-01-15'),
        endDate: new Date('2024-03-15'),
      };

      mockRepository.create.mockReturnValue(mockProject);
      mockRepository.save.mockResolvedValue(mockProject);

      const result = await service.create(createProjectDto, '550e8400-e29b-41d4-a716-446655440000');

      expect(result).toEqual(mockProject);
      expect(mockRepository.create).toHaveBeenCalledWith(
        expect.objectContaining(createProjectDto),
      );
    });
  });

  describe('findById', () => {
    it('should return a project when found', async () => {
      mockRepository.findOne.mockResolvedValue(mockProject);

      const result = await service.findById(mockProject.id);

      expect(result).toEqual(mockProject);
      expect(mockRepository.findOne).toHaveBeenCalledWith({
        where: { id: mockProject.id },
        relations: expect.arrayContaining(['createdBy', 'tasks']),
      });
    });

    it('should throw NotFoundException when project not found', async () => {
      mockRepository.findOne.mockResolvedValue(null);

      await expect(service.findById('invalid-id')).rejects.toThrow(NotFoundException);
    });
  });

  describe('findAll', () => {
    it('should return paginated projects', async () => {
      mockRepository.findAndCount.mockResolvedValue([[mockProject], 1]);

      const [projects, total] = await service.findAll(0, 10);

      expect(projects).toEqual([mockProject]);
      expect(total).toBe(1);
    });

    it('should filter projects by status', async () => {
      mockRepository.findAndCount.mockResolvedValue([[mockProject], 1]);

      const [projects] = await service.findAll(0, 10, ProjectStatus.IN_PROGRESS);

      expect(mockRepository.findAndCount).toHaveBeenCalledWith(
        expect.objectContaining({
          where: { status: ProjectStatus.IN_PROGRESS },
        }),
      );
    });
  });

  describe('update', () => {
    it('should update a project', async () => {
      const updateData = { name: 'Q2 Campaign' };
      mockRepository.findOne.mockResolvedValue(mockProject);
      mockRepository.save.mockResolvedValue({ ...mockProject, ...updateData });

      const result = await service.update(mockProject.id, updateData);

      expect(mockRepository.save).toHaveBeenCalled();
    });
  });

  describe('delete', () => {
    it('should delete a project', async () => {
      mockRepository.findOne.mockResolvedValue(mockProject);
      mockRepository.remove.mockResolvedValue(mockProject);

      await service.delete(mockProject.id);

      expect(mockRepository.remove).toHaveBeenCalledWith(mockProject);
    });
  });

  describe('updateProgress', () => {
    it('should update project progress', async () => {
      mockRepository.findOne.mockResolvedValue(mockProject);
      mockRepository.save.mockResolvedValue({ ...mockProject, progress: 75 });

      const result = await service.updateProgress(mockProject.id, 75);

      expect(result.progress).toBe(75);
    });

    it('should cap progress at 100', async () => {
      mockRepository.findOne.mockResolvedValue(mockProject);
      mockRepository.save.mockResolvedValue({ ...mockProject, progress: 100 });

      await service.updateProgress(mockProject.id, 150);

      expect(mockRepository.save).toHaveBeenCalledWith(
        expect.objectContaining({
          progress: 100,
        }),
      );
    });

    it('should ensure progress is not negative', async () => {
      mockRepository.findOne.mockResolvedValue(mockProject);
      mockRepository.save.mockResolvedValue({ ...mockProject, progress: 0 });

      await service.updateProgress(mockProject.id, -10);

      expect(mockRepository.save).toHaveBeenCalledWith(
        expect.objectContaining({
          progress: 0,
        }),
      );
    });
  });

  describe('getUserProjects', () => {
    it('should return user projects', async () => {
      mockRepository.findAndCount.mockResolvedValue([[mockProject], 1]);

      const userId = '550e8400-e29b-41d4-a716-446655440000';
      const [projects, total] = await service.getUserProjects(userId);

      expect(projects).toEqual([mockProject]);
      expect(total).toBe(1);
      expect(mockRepository.findAndCount).toHaveBeenCalledWith(
        expect.objectContaining({
          where: expect.arrayContaining([{ createdById: userId }]),
        }),
      );
    });
  });

  describe('searchProjects', () => {
    it('should search projects by name', async () => {
      const queryBuilder = {
        where: jest.fn().mockReturnThis(),
        orWhere: jest.fn().mockReturnThis(),
        take: jest.fn().mockReturnThis(),
        getMany: jest.fn().mockResolvedValue([mockProject]),
      };

      mockRepository.createQueryBuilder.mockReturnValue(queryBuilder);

      const results = await service.searchProjects('campaign');

      expect(results).toEqual([mockProject]);
    });
  });
});
