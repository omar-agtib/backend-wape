import { ProjectStatus } from '../../../entities/project.entity';
export declare class CreateProjectDto {
    name: string;
    description?: string;
    status?: ProjectStatus;
    startDate?: Date;
    endDate?: Date;
    budget?: number;
    priority?: string;
    category?: string;
    color?: string;
}
export declare class UpdateProjectDto {
    name?: string;
    description?: string;
    status?: ProjectStatus;
    startDate?: Date;
    endDate?: Date;
    budget?: number;
    spent?: number;
    priority?: string;
    category?: string;
    color?: string;
}
