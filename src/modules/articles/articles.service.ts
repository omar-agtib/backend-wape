import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ProjectArticle } from 'src/entities/project-article.entity';

@Injectable()
export class ArticlesService {
  constructor(
    @InjectRepository(ProjectArticle)
    private readonly articlesRepository: Repository<ProjectArticle>,
  ) {}

  async create(data: Partial<ProjectArticle>): Promise<ProjectArticle> {
    const article = this.articlesRepository.create(data);
    return this.articlesRepository.save(article);
  }

  async findAll(skip = 0, take = 10): Promise<[ProjectArticle[], number]> {
    return this.articlesRepository.findAndCount({
      skip,
      take,
      relations: ['project'],
      order: { createdAt: 'DESC' },
    });
  }

  async findById(id: string): Promise<ProjectArticle> {
    const article = await this.articlesRepository.findOne({
      where: { id },
      relations: ['project'],
    });
    if (!article) throw new NotFoundException(`Article not found`);
    return article;
  }

  async update(id: string, data: Partial<ProjectArticle>): Promise<ProjectArticle> {
    await this.articlesRepository.update(id, data);
    return this.findById(id);
  }

  async delete(id: string): Promise<void> {
    const article = await this.findById(id);
    await this.articlesRepository.remove(article);
  }

  async findByProject(projectId: string): Promise<ProjectArticle[]> {
    return this.articlesRepository.find({
      where: { projectId },
      order: { createdAt: 'DESC' },
    });
  }

  async findByStatus(status: string): Promise<ProjectArticle[]> {
    return this.articlesRepository.find({
      where: { status },
      relations: ['project'],
      order: { createdAt: 'DESC' },
    });
  }
}
