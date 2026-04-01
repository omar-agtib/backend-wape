import { Test, TestingModule } from '@nestjs/testing';
import { ProjectsController } from './projects.controller';
import { ProjectsService } from './projects.service';
import { CreateProjectDto } from './dtos/create-project.dto';
import { Project, ProjectStatus } from '../../entities/project.entity';

describe('ProjectsController', () => {
  let controller: ProjectsController;
  let service: ProjectsService;

  const mockProject: Project = {
    id: '550e8400-e29b-41d4-a716-446655440000',
    name: 'Test Project',
    description: 'A test project',
    status: ProjectStatus.IN_PROGRESS,
    startDate: new Date('2024-01-01'),
    endDate: new Date('2024-12-31'),
    budget: 10000,
    location: 'New York',
    tags: ['test'],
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
      controllers: [ProjectsController],
      providers: [
        {
          provide: ProjectsService,
          useValue: {
            create: jest.fn().mockResolvedValue(mockProject),
            findAll: jest.fn().mockResolvedValue([[mockProject], 1]),
            findById: jest.fn().mockResolvedValue(mockProject),
            update: jest.fn().mockResolvedValue(mockProject),
            delete: jest.fn().mockResolvedValue(undefined),
            updateProgress: jest.fn().mockResolvedValue(mockProject),
          },
        },
      ],
    }).compile();

    controller = module.get<ProjectsController>(ProjectsController);
    service = module.get<ProjectsService>(ProjectsService);
  });

  describe('create', () => {
    it('should create a project', async () => {
      const createProjectDto: CreateProjectDto = {
        name: 'Test Project',
        description: 'A test project',
        status: ProjectStatus.PLANNING,
        startDate: '2024-01-01',
        budget: 10000,
      };

      const result = await controller.create(createProjectDto, '550e8400-e29b-41d4-a716-446655440001');

      expect(result).toEqual(mockProject);
      expect(service.create).toHaveBeenCalled();
    });
  });

  describe('findAll', () => {
    it('should return all projects', async () => {
      const result = await controller.findAll(0, 10);

      expect(result[0]).toEqual([mockProject]);
      expect(result[1]).toBe(1);
      expect(service.findAll).toHaveBeenCalled();
    });
  });

  describe('findById', () => {
    it('should return a project by id', async () => {
      const result = await controller.findById(mockProject.id);

      expect(result).toEqual(mockProject);
      expect(service.findById).toHaveBeenCalledWith(mockProject.id);
    });
  });

  describe('update', () => {
    it('should update a project', async () => {
      const updateDto = { name: 'Updated Project' };

      const result = await controller.update(mockProject.id, updateDto);

      expect(result).toEqual(mockProject);
      expect(service.update).toHaveBeenCalled();
    });
  });

  describe('delete', () => {
    it('should delete a project', async () => {
      await controller.delete(mockProject.id);

      expect(service.delete).toHaveBeenCalledWith(mockProject.id);
    });
  });

  describe('updateProgress', () => {
    it('should update project progress', async () => {
      const result = await controller.updateProgress(mockProject.id, { progress: 75 });

      expect(result).toEqual(mockProject);
      expect(service.updateProgress).toHaveBeenCalled();
    });
  });
});
