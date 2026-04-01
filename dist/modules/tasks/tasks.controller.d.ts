import { TasksService } from './tasks.service';
import { CreateTaskDto } from './dtos/create-task.dto';
import { UpdateTaskDto } from './dtos/update-task.dto';
import { User } from 'src/entities/user.entity';
import { TaskStatus } from 'src/entities/task.entity';
export declare class TasksController {
    private readonly tasksService;
    constructor(tasksService: TasksService);
    create(createTaskDto: CreateTaskDto): Promise<import("src/entities/task.entity").Task>;
    findAll(skip?: string, take?: string, status?: TaskStatus, priority?: string, projectId?: string): Promise<{
        data: import("src/entities/task.entity").Task[];
        total: number;
    }>;
    getMyTasks(user: User): Promise<import("src/entities/task.entity").Task[]>;
    getProjectTasks(projectId: string, skip?: string, take?: string): Promise<{
        data: import("src/entities/task.entity").Task[];
        total: number;
    }>;
    findOne(id: string): Promise<import("src/entities/task.entity").Task>;
    update(id: string, updateTaskDto: UpdateTaskDto): Promise<import("src/entities/task.entity").Task>;
    delete(id: string): Promise<void>;
    updateStatus(id: string, body: {
        status: TaskStatus;
    }): Promise<import("src/entities/task.entity").Task>;
}
