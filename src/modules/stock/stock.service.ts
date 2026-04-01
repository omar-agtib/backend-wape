import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { StockMovement, MovementType } from 'src/entities/stock-movement.entity';
import { StockItem } from 'src/entities/stock-item.entity';
import { CreateStockDto, UpdateStockDto } from './dto/stock.dto';

@Injectable()
export class StockService {
  constructor(
    @InjectRepository(StockItem)
    private readonly stockRepository: Repository<StockItem>,
    @InjectRepository(StockMovement)
    private readonly movementRepository: Repository<StockMovement>,
  ) {}

  // ✅ FIX 1: renamed createStockItem → create; accepts DTO directly
  async create(data: CreateStockDto): Promise<StockItem> {
    const item = this.stockRepository.create(data);
    return this.stockRepository.save(item);
  }

  // ✅ FIX 2: renamed findAllItems → findAll
  async findAll(skip = 0, take = 10): Promise<[StockItem[], number]> {
    return this.stockRepository.findAndCount({
      skip: Number(skip),
      take: Number(take),
      order: { createdAt: 'DESC' },
    });
  }

  // ✅ FIX 3: renamed findItemById → findById
  async findById(id: string): Promise<StockItem> {
    const item = await this.stockRepository.findOne({
      where: { id },
      relations: ['movements'],
    });
    if (!item) throw new NotFoundException(`Stock item not found`);
    return item;
  }

  // ✅ FIX 4: renamed updateStockItem → update; accepts DTO directly
  async update(id: string, data: UpdateStockDto): Promise<StockItem> {
    await this.stockRepository.update(id, data);
    return this.findById(id);
  }

  // ✅ FIX 5: renamed deleteStockItem → delete
  async delete(id: string): Promise<void> {
    const item = await this.findById(id);
    await this.stockRepository.remove(item);
  }

  // ✅ FIX 6: added missing findBySku
  async findBySku(sku: string): Promise<StockItem> {
    const item = await this.stockRepository.findOne({
      where: { sku },
      relations: ['movements'],
    });
    if (!item) throw new NotFoundException(`Stock item with SKU ${sku} not found`);
    return item;
  }

  // ✅ FIX 7: added optional limit param; renamed to match controller
  async getLowStockItems(limit = 10): Promise<StockItem[]> {
    return this.stockRepository
      .createQueryBuilder('item')
      .where('item.quantity <= item.reorderLevel')
      .take(limit)
      .getMany();
  }

  // ✅ FIX 8: added missing updateQuantity
  async updateQuantity(id: string, quantity: number, isAddition: boolean): Promise<StockItem> {
    const item = await this.findById(id);
    if (!isAddition && item.quantity < quantity) {
      throw new BadRequestException('Insufficient stock');
    }
    item.quantity = isAddition ? item.quantity + quantity : item.quantity - quantity;
    return this.stockRepository.save(item);
  }

  // ✅ FIX 9: renamed getStockValue → getInventoryValue
  async getInventoryValue(): Promise<{ value: number }> {
    const items = await this.stockRepository.find();
    const value = items.reduce((sum, item) => sum + item.quantity * Number(item.unitCost), 0);
    return { value };
  }

  // ✅ FIX 10: added skip param to findByCategory
  async findByCategory(category: string, skip = 0): Promise<StockItem[]> {
    return this.stockRepository.find({
      where: { category },
      skip: Number(skip),
      order: { name: 'ASC' },
    });
  }

  // ✅ FIX 11: stockItemId → stockId to match StockMovement entity
  async recordMovement(
    stockItemId: string,
    type: MovementType,
    quantity: number,
    reference?: string,
  ): Promise<StockMovement> {
    const item = await this.findById(stockItemId);
    if (type === MovementType.OUTBOUND && item.quantity < quantity) {
      throw new BadRequestException('Insufficient stock');
    }
    const movement = this.movementRepository.create({
      stockId: stockItemId, // ✅ was stockItemId — must match entity column name
      movementType: type,
      quantity: type === MovementType.OUTBOUND ? -quantity : quantity,
      reference,
    });
    if (type === MovementType.INBOUND) {
      item.quantity += quantity;
    } else if (type === MovementType.OUTBOUND) {
      item.quantity -= quantity;
    }
    await this.stockRepository.save(item);
    return this.movementRepository.save(movement);
  }
}
