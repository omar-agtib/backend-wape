import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, FindOptionsWhere } from 'typeorm';
import { Task, TaskStatus, TaskPriority } from 'src/entities/task.entity';
import { CreateTaskDto } from './dtos/create-task.dto';
import { UpdateTaskDto } from './dtos/update-task.dto';

@Injectable()
export class TasksService {
  constructor(
    @InjectRepository(Task)
    private readonly tasksRepository: Repository<Task>,
  ) {}

  async create(createTaskDto: CreateTaskDto): Promise<Task> {
    const task = this.tasksRepository.create(createTaskDto);
    return this.tasksRepository.save(task);
  }

  async findAll(skip = 0, take = 10, filters?: any): Promise<[Task[], number]> {
    const where: FindOptionsWhere<Task> = {};
    if (filters?.status) where.status = filters.status;
    if (filters?.priority) where.priority = filters.priority;
    if (filters?.projectId) where.projectId = filters.projectId;

    return this.tasksRepository.findAndCount({
      where,
      skip,
      take,
      relations: ['project', 'assignedTo'],
      order: { dueDate: 'ASC' },
    });
  }

  async findById(id: string): Promise<Task> {
    const task = await this.tasksRepository.findOne({
      where: { id },
      relations: ['project', 'assignedTo', 'attachments', 'subtasks'],
    });

    if (!task) {
      throw new NotFoundException(`Task with ID ${id} not found`);
    }

    return task;
  }

  async update(id: string, updateTaskDto: UpdateTaskDto): Promise<Task> {
    const task = await this.findById(id);
    Object.assign(task, updateTaskDto);
    return this.tasksRepository.save(task);
  }

  async delete(id: string): Promise<void> {
    const task = await this.findById(id);
    await this.tasksRepository.remove(task);
  }

  async findByProject(projectId: string, skip = 0, take = 10): Promise<[Task[], number]> {
    return this.tasksRepository.findAndCount({
      where: { projectId },
      skip,
      take,
      relations: ['assignedTo'],
      order: { dueDate: 'ASC' },
    });
  }

  async findByAssignee(userId: string, status?: TaskStatus): Promise<Task[]> {
    const where: FindOptionsWhere<Task> = { assignedToId: userId };
    if (status) where.status = status;

    return this.tasksRepository.find({
      where,
      relations: ['project'],
      order: { dueDate: 'ASC' },
    });
  }

  async updateStatus(id: string, status: TaskStatus): Promise<Task> {
    const task = await this.findById(id);
    task.status = status;
    if (status === TaskStatus.COMPLETED) {
      task.completedDate = new Date();
    }
    return this.tasksRepository.save(task);
  }

  async getTasksByPriority(priority: TaskPriority, skip = 0, take = 10): Promise<[Task[], number]> {
    return this.tasksRepository.findAndCount({
      where: { priority },
      skip,
      take,
      relations: ['project', 'assignedTo'],
    });
  }
}
