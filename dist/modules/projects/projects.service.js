"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProjectsService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const project_entity_1 = require("../../entities/project.entity");
let ProjectsService = class ProjectsService {
    constructor(projectsRepository) {
        this.projectsRepository = projectsRepository;
    }
    async create(createProjectDto, userId) {
        const project = this.projectsRepository.create({
            ...createProjectDto,
            createdById: userId,
        });
        return this.projectsRepository.save(project);
    }
    async findAll(skip = 0, take = 10, status) {
        const where = status ? { status } : {};
        return this.projectsRepository.findAndCount({
            where,
            skip,
            take,
            relations: ['createdBy', 'assignedTo', 'tasks'],
            order: { createdAt: 'DESC' },
        });
    }
    async findById(id) {
        const project = await this.projectsRepository.findOne({
            where: { id },
            relations: ['createdBy', 'assignedTo', 'tasks', 'articles', 'attachments'],
        });
        if (!project) {
            throw new common_1.NotFoundException(`Project with ID ${id} not found`);
        }
        return project;
    }
    async update(id, updateProjectDto) {
        const project = await this.findById(id);
        Object.assign(project, updateProjectDto);
        return this.projectsRepository.save(project);
    }
    async delete(id) {
        const project = await this.findById(id);
        await this.projectsRepository.remove(project);
    }
    async updateProgress(id, progress) {
        const project = await this.findById(id);
        project.progress = Math.min(100, Math.max(0, progress));
        return this.projectsRepository.save(project);
    }
    async getUserProjects(userId, skip = 0, take = 10) {
        return this.projectsRepository.findAndCount({
            where: [{ createdById: userId }, { assignedToId: userId }],
            skip,
            take,
            relations: ['createdBy', 'assignedTo'],
            order: { createdAt: 'DESC' },
        });
    }
    async searchProjects(query, limit = 20) {
        return this.projectsRepository
            .createQueryBuilder('project')
            .where('project.name ILIKE :query', { query: `%${query}%` })
            .orWhere('project.description ILIKE :query', { query: `%${query}%` })
            .take(limit)
            .getMany();
    }
};
exports.ProjectsService = ProjectsService;
exports.ProjectsService = ProjectsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(project_entity_1.Project)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], ProjectsService);
