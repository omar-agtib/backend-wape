import { Repository } from 'typeorm';
import { Project, ProjectStatus } from 'src/entities/project.entity';
import { CreateProjectDto } from './dtos/create-project.dto';
import { UpdateProjectDto } from './dtos/update-project.dto';
export declare class ProjectsService {
    private readonly projectsRepository;
    constructor(projectsRepository: Repository<Project>);
    create(createProjectDto: CreateProjectDto, userId: string): Promise<Project>;
    findAll(skip?: number, take?: number, status?: ProjectStatus): Promise<[Project[], number]>;
    findById(id: string): Promise<Project>;
    update(id: string, updateProjectDto: UpdateProjectDto): Promise<Project>;
    delete(id: string): Promise<void>;
    updateProgress(id: string, progress: number): Promise<Project>;
    getUserProjects(userId: string, skip?: number, take?: number): Promise<[Project[], number]>;
    searchProjects(query: string, limit?: number): Promise<Project[]>;
}
