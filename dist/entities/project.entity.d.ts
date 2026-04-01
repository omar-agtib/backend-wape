import { User } from './user.entity';
import { Task } from './task.entity';
import { ProjectArticle } from './project-article.entity';
import { Invoice } from './invoice.entity';
import { Attachment } from './attachment.entity';
export declare enum ProjectStatus {
    PLANNING = "planning",
    IN_PROGRESS = "in_progress",
    ON_HOLD = "on_hold",
    COMPLETED = "completed",
    CANCELLED = "cancelled"
}
export declare class Project {
    id: string;
    name: string;
    description: string;
    status: ProjectStatus;
    startDate: Date;
    endDate: Date;
    budget: number;
    location: string;
    tags: string[];
    progress: number;
    createdAt: Date;
    updatedAt: Date;
    createdBy: User;
    createdById: string;
    assignedTo: User;
    assignedToId: string;
    tasks: Task[];
    articles: ProjectArticle[];
    invoices: Invoice[];
    attachments: Attachment[];
}
