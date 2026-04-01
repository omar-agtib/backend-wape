import { StockService } from './stock.service';
import { CreateStockDto, UpdateStockDto } from './dto/stock.dto';
export declare class StockController {
    private readonly stockService;
    constructor(stockService: StockService);
    create(createStockDto: CreateStockDto): Promise<import("../../entities/stock-item.entity").StockItem>;
    findAll(skip?: number, take?: number): Promise<[import("../../entities/stock-item.entity").StockItem[], number]>;
    findByCategory(category: string, skip?: number): Promise<import("../../entities/stock-item.entity").StockItem[]>;
    findBySku(sku: string): Promise<import("../../entities/stock-item.entity").StockItem>;
    getLowStock(limit?: number): Promise<import("../../entities/stock-item.entity").StockItem[]>;
    getInventoryValue(): Promise<{
        value: number;
    }>;
    findOne(id: string): Promise<import("../../entities/stock-item.entity").StockItem>;
    update(id: string, updateStockDto: UpdateStockDto): Promise<import("../../entities/stock-item.entity").StockItem>;
    updateQuantity(id: string, { quantity, isAddition }: {
        quantity: number;
        isAddition: boolean;
    }): Promise<import("../../entities/stock-item.entity").StockItem>;
    delete(id: string): Promise<void>;
}
