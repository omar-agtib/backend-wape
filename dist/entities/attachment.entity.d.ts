import { Project } from './project.entity';
import { Task } from './task.entity';
export declare enum AttachmentType {
    IMAGE = "image",
    DOCUMENT = "document",
    VIDEO = "video",
    AUDIO = "audio",
    OTHER = "other"
}
export declare class Attachment {
    id: string;
    originalName: string;
    filename: string;
    mimeType: string;
    size: number;
    url: string;
    type: AttachmentType;
    createdAt: Date;
    project: Project;
    projectId: string;
    task: Task;
    taskId: string;
}
