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
exports.PersonnelService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const personnel_assignment_entity_1 = require("../../entities/personnel-assignment.entity");
let PersonnelService = class PersonnelService {
    constructor(personnelRepository) {
        this.personnelRepository = personnelRepository;
    }
    async create(data) {
        const personnel = this.personnelRepository.create(data);
        return this.personnelRepository.save(personnel);
    }
    async findAll(skip = 0, take = 10) {
        return this.personnelRepository.findAndCount({
            skip,
            take,
            relations: ['user'],
            order: { createdAt: 'DESC' },
        });
    }
    async findById(id) {
        const personnel = await this.personnelRepository.findOne({
            where: { id },
            relations: ['user'],
        });
        if (!personnel)
            throw new common_1.NotFoundException(`Personnel not found`);
        return personnel;
    }
    async update(id, data) {
        await this.personnelRepository.update(id, data);
        return this.findById(id);
    }
    async delete(id) {
        const personnel = await this.findById(id);
        await this.personnelRepository.remove(personnel);
    }
    async findByUserId(userId) {
        return this.personnelRepository.find({
            where: { userId },
            relations: ['user'],
        });
    }
    async findByDepartment(department) {
        return this.personnelRepository.find({
            where: { department },
            relations: ['user'],
        });
    }
};
exports.PersonnelService = PersonnelService;
exports.PersonnelService = PersonnelService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(personnel_assignment_entity_1.PersonnelAssignment)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], PersonnelService);
