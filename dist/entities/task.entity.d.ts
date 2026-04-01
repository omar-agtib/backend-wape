import { Project } from './project.entity';
import { User } from './user.entity';
import { Attachment } from './attachment.entity';
export declare enum TaskStatus {
    TODO = "todo",
    IN_PROGRESS = "in_progress",
    IN_REVIEW = "in_review",
    COMPLETED = "completed",
    BLOCKED = "blocked"
}
export declare enum TaskPriority {
    LOW = "low",
    MEDIUM = "medium",
    HIGH = "high",
    CRITICAL = "critical"
}
export declare class Task {
    id: string;
    title: string;
    description: string;
    status: TaskStatus;
    priority: TaskPriority;
    dueDate: Date;
    startDate: Date;
    completedDate: Date;
    progress: number;
    estimatedHours: number;
    actualHours: number;
    tags: string[];
    createdAt: Date;
    updatedAt: Date;
    project: Project;
    projectId: string;
    assignedTo: User;
    assignedToId: string;
    attachments: Attachment[];
    parentTask: Task;
    parentTaskId: string;
    subtasks: Task[];
}
