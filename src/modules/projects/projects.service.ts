import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, FindOptionsWhere, Like } from 'typeorm';
import { Project, ProjectStatus } from 'src/entities/project.entity';
import { CreateProjectDto } from './dtos/create-project.dto';
import { UpdateProjectDto } from './dtos/update-project.dto';

@Injectable()
export class ProjectsService {
  constructor(
    @InjectRepository(Project)
    private readonly projectsRepository: Repository<Project>,
  ) {}

  async create(createProjectDto: CreateProjectDto, userId: string): Promise<Project> {
    const project = this.projectsRepository.create({
      ...createProjectDto,
      createdById: userId,
    });
    return this.projectsRepository.save(project);
  }

  async findAll(skip = 0, take = 10, status?: ProjectStatus): Promise<[Project[], number]> {
    const where: FindOptionsWhere<Project> = status ? { status } : {};

    return this.projectsRepository.findAndCount({
      where,
      skip,
      take,
      relations: ['createdBy', 'assignedTo', 'tasks'],
      order: { createdAt: 'DESC' },
    });
  }

  async findById(id: string): Promise<Project> {
    const project = await this.projectsRepository.findOne({
      where: { id },
      relations: ['createdBy', 'assignedTo', 'tasks', 'articles', 'attachments'],
    });

    if (!project) {
      throw new NotFoundException(`Project with ID ${id} not found`);
    }

    return project;
  }

  async update(id: string, updateProjectDto: UpdateProjectDto): Promise<Project> {
    const project = await this.findById(id);
    Object.assign(project, updateProjectDto);
    return this.projectsRepository.save(project);
  }

  async delete(id: string): Promise<void> {
    const project = await this.findById(id);
    await this.projectsRepository.remove(project);
  }

  async updateProgress(id: string, progress: number): Promise<Project> {
    const project = await this.findById(id);
    project.progress = Math.min(100, Math.max(0, progress));
    return this.projectsRepository.save(project);
  }

  async getUserProjects(userId: string, skip = 0, take = 10): Promise<[Project[], number]> {
    return this.projectsRepository.findAndCount({
      where: [{ createdById: userId }, { assignedToId: userId }],
      skip,
      take,
      relations: ['createdBy', 'assignedTo'],
      order: { createdAt: 'DESC' },
    });
  }

  async searchProjects(query: string, limit = 20): Promise<Project[]> {
    return this.projectsRepository
      .createQueryBuilder('project')
      .where('project.name ILIKE :query', { query: `%${query}%` })
      .orWhere('project.description ILIKE :query', { query: `%${query}%` })
      .take(limit)
      .getMany();
  }
}
