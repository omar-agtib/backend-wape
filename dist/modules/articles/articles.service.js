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
exports.ArticlesService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const project_article_entity_1 = require("../../entities/project-article.entity");
let ArticlesService = class ArticlesService {
    constructor(articlesRepository) {
        this.articlesRepository = articlesRepository;
    }
    async create(data) {
        const article = this.articlesRepository.create(data);
        return this.articlesRepository.save(article);
    }
    async findAll(skip = 0, take = 10) {
        return this.articlesRepository.findAndCount({
            skip,
            take,
            relations: ['project'],
            order: { createdAt: 'DESC' },
        });
    }
    async findById(id) {
        const article = await this.articlesRepository.findOne({
            where: { id },
            relations: ['project'],
        });
        if (!article)
            throw new common_1.NotFoundException(`Article not found`);
        return article;
    }
    async update(id, data) {
        await this.articlesRepository.update(id, data);
        return this.findById(id);
    }
    async delete(id) {
        const article = await this.findById(id);
        await this.articlesRepository.remove(article);
    }
    async findByProject(projectId) {
        return this.articlesRepository.find({
            where: { projectId },
            order: { createdAt: 'DESC' },
        });
    }
    async findByStatus(status) {
        return this.articlesRepository.find({
            where: { status },
            relations: ['project'],
            order: { createdAt: 'DESC' },
        });
    }
};
exports.ArticlesService = ArticlesService;
exports.ArticlesService = ArticlesService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(project_article_entity_1.ProjectArticle)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], ArticlesService);
