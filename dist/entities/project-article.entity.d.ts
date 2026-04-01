import { Project } from './project.entity';
export declare class ProjectArticle {
    id: string;
    title: string;
    content: string;
    author: string;
    status: string;
    tags: string[];
    createdAt: Date;
    updatedAt: Date;
    project: Project;
    projectId: string;
}
