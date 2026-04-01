import { TaskStatus, TaskPriority } from '../../../entities/task.entity';
export declare class CreateTaskDto {
    title: string;
    description?: string;
    projectId: string;
    status?: TaskStatus;
    priority?: TaskPriority;
    dueDate?: Date;
    assigneeId?: string;
    progress?: number;
    estimatedHours?: number;
    tags?: string;
}
export declare class UpdateTaskDto {
    title?: string;
    description?: string;
    status?: TaskStatus;
    priority?: TaskPriority;
    dueDate?: Date;
    assigneeId?: string;
    progress?: number;
    estimatedHours?: number;
    actualHours?: number;
    tags?: string;
}
