import { Repository } from 'typeorm';
import { ProjectArticle } from 'src/entities/project-article.entity';
export declare class ArticlesService {
    private readonly articlesRepository;
    constructor(articlesRepository: Repository<ProjectArticle>);
    create(data: Partial<ProjectArticle>): Promise<ProjectArticle>;
    findAll(skip?: number, take?: number): Promise<[ProjectArticle[], number]>;
    findById(id: string): Promise<ProjectArticle>;
    update(id: string, data: Partial<ProjectArticle>): Promise<ProjectArticle>;
    delete(id: string): Promise<void>;
    findByProject(projectId: string): Promise<ProjectArticle[]>;
    findByStatus(status: string): Promise<ProjectArticle[]>;
}
