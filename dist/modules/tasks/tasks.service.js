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
exports.TasksService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const task_entity_1 = require("../../entities/task.entity");
let TasksService = class TasksService {
    constructor(tasksRepository) {
        this.tasksRepository = tasksRepository;
    }
    async create(createTaskDto) {
        const task = this.tasksRepository.create(createTaskDto);
        return this.tasksRepository.save(task);
    }
    async findAll(skip = 0, take = 10, filters) {
        const where = {};
        if (filters?.status)
            where.status = filters.status;
        if (filters?.priority)
            where.priority = filters.priority;
        if (filters?.projectId)
            where.projectId = filters.projectId;
        return this.tasksRepository.findAndCount({
            where,
            skip,
            take,
            relations: ['project', 'assignedTo'],
            order: { dueDate: 'ASC' },
        });
    }
    async findById(id) {
        const task = await this.tasksRepository.findOne({
            where: { id },
            relations: ['project', 'assignedTo', 'attachments', 'subtasks'],
        });
        if (!task) {
            throw new common_1.NotFoundException(`Task with ID ${id} not found`);
        }
        return task;
    }
    async update(id, updateTaskDto) {
        const task = await this.findById(id);
        Object.assign(task, updateTaskDto);
        return this.tasksRepository.save(task);
    }
    async delete(id) {
        const task = await this.findById(id);
        await this.tasksRepository.remove(task);
    }
    async findByProject(projectId, skip = 0, take = 10) {
        return this.tasksRepository.findAndCount({
            where: { projectId },
            skip,
            take,
            relations: ['assignedTo'],
            order: { dueDate: 'ASC' },
        });
    }
    async findByAssignee(userId, status) {
        const where = { assignedToId: userId };
        if (status)
            where.status = status;
        return this.tasksRepository.find({
            where,
            relations: ['project'],
            order: { dueDate: 'ASC' },
        });
    }
    async updateStatus(id, status) {
        const task = await this.findById(id);
        task.status = status;
        if (status === task_entity_1.TaskStatus.COMPLETED) {
            task.completedDate = new Date();
        }
        return this.tasksRepository.save(task);
    }
    async getTasksByPriority(priority, skip = 0, take = 10) {
        return this.tasksRepository.findAndCount({
            where: { priority },
            skip,
            take,
            relations: ['project', 'assignedTo'],
        });
    }
};
exports.TasksService = TasksService;
exports.TasksService = TasksService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(task_entity_1.Task)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], TasksService);
