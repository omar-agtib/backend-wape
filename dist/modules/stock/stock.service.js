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
exports.StockService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const stock_movement_entity_1 = require("../../entities/stock-movement.entity");
const stock_item_entity_1 = require("../../entities/stock-item.entity");
let StockService = class StockService {
    constructor(stockRepository, movementRepository) {
        this.stockRepository = stockRepository;
        this.movementRepository = movementRepository;
    }
    // ✅ FIX 1: renamed createStockItem → create; accepts DTO directly
    async create(data) {
        const item = this.stockRepository.create(data);
        return this.stockRepository.save(item);
    }
    // ✅ FIX 2: renamed findAllItems → findAll
    async findAll(skip = 0, take = 10) {
        return this.stockRepository.findAndCount({
            skip: Number(skip),
            take: Number(take),
            order: { createdAt: 'DESC' },
        });
    }
    // ✅ FIX 3: renamed findItemById → findById
    async findById(id) {
        const item = await this.stockRepository.findOne({
            where: { id },
            relations: ['movements'],
        });
        if (!item)
            throw new common_1.NotFoundException(`Stock item not found`);
        return item;
    }
    // ✅ FIX 4: renamed updateStockItem → update; accepts DTO directly
    async update(id, data) {
        await this.stockRepository.update(id, data);
        return this.findById(id);
    }
    // ✅ FIX 5: renamed deleteStockItem → delete
    async delete(id) {
        const item = await this.findById(id);
        await this.stockRepository.remove(item);
    }
    // ✅ FIX 6: added missing findBySku
    async findBySku(sku) {
        const item = await this.stockRepository.findOne({
            where: { sku },
            relations: ['movements'],
        });
        if (!item)
            throw new common_1.NotFoundException(`Stock item with SKU ${sku} not found`);
        return item;
    }
    // ✅ FIX 7: added optional limit param; renamed to match controller
    async getLowStockItems(limit = 10) {
        return this.stockRepository
            .createQueryBuilder('item')
            .where('item.quantity <= item.reorderLevel')
            .take(limit)
            .getMany();
    }
    // ✅ FIX 8: added missing updateQuantity
    async updateQuantity(id, quantity, isAddition) {
        const item = await this.findById(id);
        if (!isAddition && item.quantity < quantity) {
            throw new common_1.BadRequestException('Insufficient stock');
        }
        item.quantity = isAddition ? item.quantity + quantity : item.quantity - quantity;
        return this.stockRepository.save(item);
    }
    // ✅ FIX 9: renamed getStockValue → getInventoryValue
    async getInventoryValue() {
        const items = await this.stockRepository.find();
        const value = items.reduce((sum, item) => sum + item.quantity * Number(item.unitCost), 0);
        return { value };
    }
    // ✅ FIX 10: added skip param to findByCategory
    async findByCategory(category, skip = 0) {
        return this.stockRepository.find({
            where: { category },
            skip: Number(skip),
            order: { name: 'ASC' },
        });
    }
    // ✅ FIX 11: stockItemId → stockId to match StockMovement entity
    async recordMovement(stockItemId, type, quantity, reference) {
        const item = await this.findById(stockItemId);
        if (type === stock_movement_entity_1.MovementType.OUTBOUND && item.quantity < quantity) {
            throw new common_1.BadRequestException('Insufficient stock');
        }
        const movement = this.movementRepository.create({
            stockId: stockItemId, // ✅ was stockItemId — must match entity column name
            movementType: type,
            quantity: type === stock_movement_entity_1.MovementType.OUTBOUND ? -quantity : quantity,
            reference,
        });
        if (type === stock_movement_entity_1.MovementType.INBOUND) {
            item.quantity += quantity;
        }
        else if (type === stock_movement_entity_1.MovementType.OUTBOUND) {
            item.quantity -= quantity;
        }
        await this.stockRepository.save(item);
        return this.movementRepository.save(movement);
    }
};
exports.StockService = StockService;
exports.StockService = StockService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(stock_item_entity_1.StockItem)),
    __param(1, (0, typeorm_1.InjectRepository)(stock_movement_entity_1.StockMovement)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository])
], StockService);
