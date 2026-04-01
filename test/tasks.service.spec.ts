import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { TasksService } from '../src/modules/tasks/tasks.service';
import { Task, TaskStatus, TaskPriority } from '../src/entities/task.entity';
import { NotFoundException } from '@nestjs/common';
import { Repository } from 'typeorm';

describe('TasksService', () => {
  let service: TasksService;
  let repository: Repository<Task>;

  const mockTask: Task = {
    id: '123',
    title: 'Test Task',
    description: 'A test task',
    status: TaskStatus.TODO,
    priority: TaskPriority.MEDIUM,
    dueDate: new Date(),
    startDate: null,
    completedDate: null,
    progress: 0,
    estimatedHours: 8,
    actualHours: 0,
    tags: ['testing'],
    projectId: 'project-123',
    project: null,
    assigneeId: 'user-123',
    assignee: null,
    attachments: [],
    parentTaskId: null,
    parentTask: null,
    subtasks: [],
    createdAt: new Date(),
    updatedAt: new Date(),
    deletedAt: null,
  };

  const mockRepository = {
    create: jest.fn(),
    save: jest.fn(),
    findOne: jest.fn(),
    findAndCount: jest.fn(),
    find: jest.fn(),
    delete: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        TasksService,
        {
          provide: getRepositoryToken(Task),
          useValue: mockRepository,
        },
      ],
    }).compile();

    service = module.get<TasksService>(TasksService);
    repository = module.get<Repository<Task>>(getRepositoryToken(Task));
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('create', () => {
    it('should create a new task', async () => {
      const createTaskDto = {
        title: 'New Task',
        projectId: 'project-123',
      };

      mockRepository.create.mockReturnValueOnce(mockTask);
      mockRepository.save.mockResolvedValueOnce(mockTask);

      const result = await service.create(createTaskDto as any);

      expect(result).toEqual(mockTask);
      expect(repository.create).toHaveBeenCalledWith(createTaskDto);
    });
  });

  describe('findById', () => {
    it('should find a task by ID', async () => {
      mockRepository.findOne.mockResolvedValueOnce(mockTask);

      const result = await service.findById('123');

      expect(result).toEqual(mockTask);
    });

    it('should throw NotFoundException if task not found', async () => {
      mockRepository.findOne.mockResolvedValueOnce(null);

      await expect(service.findById('999')).rejects.toThrow(NotFoundException);
    });
  });

  describe('findByStatus', () => {
    it('should find tasks by status', async () => {
      mockRepository.findAndCount.mockResolvedValueOnce([[mockTask], 1]);

      const result = await service.findByStatus(TaskStatus.TODO);

      expect(result.data).toHaveLength(1);
      expect(result.total).toBe(1);
    });
  });

  describe('updateStatus', () => {
    it('should update task status to completed', async () => {
      const completedTask = { ...mockTask, status: TaskStatus.COMPLETED, completedDate: new Date() };
      mockRepository.findOne.mockResolvedValueOnce(mockTask);
      mockRepository.save.mockResolvedValueOnce(completedTask);

      const result = await service.updateStatus('123', TaskStatus.COMPLETED);

      expect(result.status).toBe(TaskStatus.COMPLETED);
      expect(result.completedDate).toBeDefined();
    });
  });

  describe('updateProgress', () => {
    it('should update task progress', async () => {
      mockRepository.findOne.mockResolvedValueOnce(mockTask);
      mockRepository.save.mockResolvedValueOnce({ ...mockTask, progress: 50 });

      const result = await service.updateProgress('123', 50);

      expect(result.progress).toBe(50);
    });

    it('should clamp progress between 0 and 100', async () => {
      mockRepository.findOne.mockResolvedValueOnce(mockTask);
      mockRepository.save.mockResolvedValueOnce({ ...mockTask, progress: 100 });

      const result = await service.updateProgress('123', 150);

      expect(result.progress).toBe(100);
    });
  });

  describe('getTaskStats', () => {
    it('should return task statistics for a project', async () => {
      mockRepository.find.mockResolvedValueOnce([
        { ...mockTask, status: TaskStatus.TODO },
        { ...mockTask, status: TaskStatus.IN_PROGRESS },
        { ...mockTask, status: 'done' },
      ]);

      const result = await service.getTaskStats('project-123');

      expect(result.total).toBe(3);
      expect(result.byStatus).toBeDefined();
      expect(result.byPriority).toBeDefined();
      expect(result.avgProgress).toBeDefined();
    });
  });
});
