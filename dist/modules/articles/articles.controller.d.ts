import { ArticlesService } from './articles.service';
export declare class ArticlesController {
    private readonly articlesService;
    constructor(articlesService: ArticlesService);
    create(data: any): Promise<import("../../entities/project-article.entity").ProjectArticle>;
    findAll(skip?: string, take?: string): Promise<{
        data: import("../../entities/project-article.entity").ProjectArticle[];
        total: number;
    }>;
    findOne(id: string): Promise<import("../../entities/project-article.entity").ProjectArticle>;
    update(id: string, data: any): Promise<import("../../entities/project-article.entity").ProjectArticle>;
    delete(id: string): Promise<void>;
    findByProject(projectId: string): Promise<import("../../entities/project-article.entity").ProjectArticle[]>;
    findByStatus(status: string): Promise<import("../../entities/project-article.entity").ProjectArticle[]>;
}
