import { TaskPriority } from 'src/entities/task.entity';
export declare class CreateTaskDto {
    title: string;
    description?: string;
    projectId: string;
    dueDate: Date;
    priority?: TaskPriority;
    assignedToId?: string;
    estimatedHours?: number;
    tags?: string[];
}
