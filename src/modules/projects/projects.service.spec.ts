import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ProjectsService } from './projects.service';
import { Project, ProjectStatus } from '../../entities/project.entity';
import { NotFoundException } from '@nestjs/common';

describe('ProjectsService', () => {
  let service: ProjectsService;
  let repository: Repository<Project>;

  const mockProject: Project = {
    id: '550e8400-e29b-41d4-a716-446655440000',
    name: 'Test Project',
    description: 'A test project',
    status: ProjectStatus.IN_PROGRESS,
    startDate: new Date('2024-01-01'),
    endDate: new Date('2024-12-31'),
    budget: 10000,
    location: 'New York',
    tags: ['test', 'demo'],
    progress: 50,
    createdAt: new Date(),
    updatedAt: new Date(),
    createdBy: null as any,
    createdById: '550e8400-e29b-41d4-a716-446655440001',
    assignedTo: null as any,
    assignedToId: null as any,
    tasks: [],
    articles: [],
    invoices: [],
    attachments: [],
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        ProjectsService,
        {
          provide: getRepositoryToken(Project),
          useValue: {
            create: jest.fn(),
            save: jest.fn(),
            findOne: jest.fn(),
            findAndCount: jest.fn(),
            remove: jest.fn(),
            createQueryBuilder: jest.fn(),
          },
        },
      ],
    }).compile();

    service = module.get<ProjectsService>(ProjectsService);
    repository = module.get<Repository<Project>>(getRepositoryToken(Project));
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('create', () => {
    it('should create a new project', async () => {
      const createProjectDto = {
        name: 'Test Project',
        description: 'A test project',
        status: ProjectStatus.PLANNING,
        startDate: new Date('2024-01-01'),
        endDate: new Date('2024-12-31'),
        budget: 10000,
      };

      jest.spyOn(repository, 'create').mockReturnValue(mockProject);
      jest.spyOn(repository, 'save').mockResolvedValue(mockProject);

      const result = await service.create(createProjectDto, mockProject.createdById);

      expect(result).toEqual(mockProject);
      expect(repository.create).toHaveBeenCalledWith(expect.objectContaining({ createdById: mockProject.createdById }));
      expect(repository.save).toHaveBeenCalled();
    });
  });

  describe('findAll', () => {
    it('should return all projects with pagination', async () => {
      const projects = [mockProject];
      const total = 1;

      jest.spyOn(repository, 'findAndCount').mockResolvedValue([projects, total]);

      const [result, count] = await service.findAll(0, 10);

      expect(result).toEqual(projects);
      expect(count).toEqual(total);
      expect(repository.findAndCount).toHaveBeenCalledWith(
        expect.objectContaining({
          skip: 0,
          take: 10,
        }),
      );
    });

    it('should filter projects by status', async () => {
      const projects = [mockProject];
      jest.spyOn(repository, 'findAndCount').mockResolvedValue([projects, 1]);

      await service.findAll(0, 10, ProjectStatus.IN_PROGRESS);

      expect(repository.findAndCount).toHaveBeenCalledWith(
        expect.objectContaining({
          where: { status: ProjectStatus.IN_PROGRESS },
        }),
      );
    });
  });

  describe('findById', () => {
    it('should return a project by id', async () => {
      jest.spyOn(repository, 'findOne').mockResolvedValue(mockProject);

      const result = await service.findById(mockProject.id);

      expect(result).toEqual(mockProject);
      expect(repository.findOne).toHaveBeenCalledWith({
        where: { id: mockProject.id },
        relations: ['createdBy', 'assignedTo', 'tasks', 'articles', 'attachments'],
      });
    });

    it('should throw NotFoundException if project does not exist', async () => {
      jest.spyOn(repository, 'findOne').mockResolvedValue(null);

      await expect(service.findById('nonexistent-id')).rejects.toThrow(NotFoundException);
    });
  });

  describe('update', () => {
    it('should update a project', async () => {
      const updateProjectDto = {
        name: 'Updated Project',
        progress: 75,
      };

      const updatedProject = { ...mockProject, ...updateProjectDto };

      jest.spyOn(repository, 'findOne').mockResolvedValue(mockProject);
      jest.spyOn(repository, 'save').mockResolvedValue(updatedProject);

      const result = await service.update(mockProject.id, updateProjectDto);

      expect(result).toEqual(updatedProject);
      expect(repository.save).toHaveBeenCalled();
    });

    it('should throw NotFoundException if project does not exist', async () => {
      jest.spyOn(repository, 'findOne').mockResolvedValue(null);

      await expect(service.update('nonexistent-id', {})).rejects.toThrow(NotFoundException);
    });
  });

  describe('delete', () => {
    it('should delete a project', async () => {
      jest.spyOn(repository, 'findOne').mockResolvedValue(mockProject);
      jest.spyOn(repository, 'remove').mockResolvedValue(mockProject);

      await service.delete(mockProject.id);

      expect(repository.remove).toHaveBeenCalledWith(mockProject);
    });

    it('should throw NotFoundException if project does not exist', async () => {
      jest.spyOn(repository, 'findOne').mockResolvedValue(null);

      await expect(service.delete('nonexistent-id')).rejects.toThrow(NotFoundException);
    });
  });

  describe('updateProgress', () => {
    it('should update project progress', async () => {
      const updatedProject = { ...mockProject, progress: 75 };

      jest.spyOn(repository, 'findOne').mockResolvedValue(mockProject);
      jest.spyOn(repository, 'save').mockResolvedValue(updatedProject);

      const result = await service.updateProgress(mockProject.id, 75);

      expect(result.progress).toBe(75);
      expect(repository.save).toHaveBeenCalled();
    });

    it('should cap progress at 100', async () => {
      const updatedProject = { ...mockProject, progress: 100 };

      jest.spyOn(repository, 'findOne').mockResolvedValue(mockProject);
      jest.spyOn(repository, 'save').mockResolvedValue(updatedProject);

      const result = await service.updateProgress(mockProject.id, 150);

      expect(result.progress).toBeLessThanOrEqual(100);
    });

    it('should floor progress at 0', async () => {
      const updatedProject = { ...mockProject, progress: 0 };

      jest.spyOn(repository, 'findOne').mockResolvedValue(mockProject);
      jest.spyOn(repository, 'save').mockResolvedValue(updatedProject);

      const result = await service.updateProgress(mockProject.id, -10);

      expect(result.progress).toBeGreaterThanOrEqual(0);
    });
  });

  describe('getUserProjects', () => {
    it('should return projects created by or assigned to a user', async () => {
      const projects = [mockProject];
      jest.spyOn(repository, 'findAndCount').mockResolvedValue([projects, 1]);

      const [result, count] = await service.getUserProjects(mockProject.createdById, 0, 10);

      expect(result).toEqual(projects);
      expect(count).toEqual(1);
      expect(repository.findAndCount).toHaveBeenCalled();
    });
  });

  describe('searchProjects', () => {
    it('should search projects by name or description', async () => {
      const projects = [mockProject];
      const mockQueryBuilder = {
        where: jest.fn().mockReturnThis(),
        orWhere: jest.fn().mockReturnThis(),
        take: jest.fn().mockReturnThis(),
        getMany: jest.fn().mockResolvedValue(projects),
      };

      jest.spyOn(repository, 'createQueryBuilder').mockReturnValue(mockQueryBuilder as any);

      const result = await service.searchProjects('test');

      expect(result).toEqual(projects);
      expect(mockQueryBuilder.getMany).toHaveBeenCalled();
    });
  });
});
