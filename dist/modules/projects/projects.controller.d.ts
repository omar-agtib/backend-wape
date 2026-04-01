import { ProjectsService } from './projects.service';
import { CreateProjectDto } from './dtos/create-project.dto';
import { UpdateProjectDto } from './dtos/update-project.dto';
import { User } from 'src/entities/user.entity';
import { ProjectStatus } from 'src/entities/project.entity';
export declare class ProjectsController {
    private readonly projectsService;
    constructor(projectsService: ProjectsService);
    create(createProjectDto: CreateProjectDto, user: User): Promise<import("src/entities/project.entity").Project>;
    findAll(skip?: string, take?: string, status?: ProjectStatus): Promise<{
        data: import("src/entities/project.entity").Project[];
        total: number;
        skip: number;
        take: number;
    }>;
    getUserProjects(skip: string | undefined, take: string | undefined, user: User): Promise<{
        data: import("src/entities/project.entity").Project[];
        total: number;
    }>;
    searchProjects(query: string): Promise<import("src/entities/project.entity").Project[]>;
    findOne(id: string): Promise<import("src/entities/project.entity").Project>;
    update(id: string, updateProjectDto: UpdateProjectDto): Promise<import("src/entities/project.entity").Project>;
    delete(id: string): Promise<void>;
    updateProgress(id: string, body: {
        progress: number;
    }): Promise<import("src/entities/project.entity").Project>;
}
