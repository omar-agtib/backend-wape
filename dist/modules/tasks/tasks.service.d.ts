import { Repository } from 'typeorm';
import { Task, TaskStatus, TaskPriority } from 'src/entities/task.entity';
import { CreateTaskDto } from './dtos/create-task.dto';
import { UpdateTaskDto } from './dtos/update-task.dto';
export declare class TasksService {
    private readonly tasksRepository;
    constructor(tasksRepository: Repository<Task>);
    create(createTaskDto: CreateTaskDto): Promise<Task>;
    findAll(skip?: number, take?: number, filters?: any): Promise<[Task[], number]>;
    findById(id: string): Promise<Task>;
    update(id: string, updateTaskDto: UpdateTaskDto): Promise<Task>;
    delete(id: string): Promise<void>;
    findByProject(projectId: string, skip?: number, take?: number): Promise<[Task[], number]>;
    findByAssignee(userId: string, status?: TaskStatus): Promise<Task[]>;
    updateStatus(id: string, status: TaskStatus): Promise<Task>;
    getTasksByPriority(priority: TaskPriority, skip?: number, take?: number): Promise<[Task[], number]>;
}
