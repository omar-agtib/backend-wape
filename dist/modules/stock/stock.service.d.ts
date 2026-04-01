import { Repository } from 'typeorm';
import { StockMovement, MovementType } from 'src/entities/stock-movement.entity';
import { StockItem } from 'src/entities/stock-item.entity';
import { CreateStockDto, UpdateStockDto } from './dto/stock.dto';
export declare class StockService {
    private readonly stockRepository;
    private readonly movementRepository;
    constructor(stockRepository: Repository<StockItem>, movementRepository: Repository<StockMovement>);
    create(data: CreateStockDto): Promise<StockItem>;
    findAll(skip?: number, take?: number): Promise<[StockItem[], number]>;
    findById(id: string): Promise<StockItem>;
    update(id: string, data: UpdateStockDto): Promise<StockItem>;
    delete(id: string): Promise<void>;
    findBySku(sku: string): Promise<StockItem>;
    getLowStockItems(limit?: number): Promise<StockItem[]>;
    updateQuantity(id: string, quantity: number, isAddition: boolean): Promise<StockItem>;
    getInventoryValue(): Promise<{
        value: number;
    }>;
    findByCategory(category: string, skip?: number): Promise<StockItem[]>;
    recordMovement(stockItemId: string, type: MovementType, quantity: number, reference?: string): Promise<StockMovement>;
}
