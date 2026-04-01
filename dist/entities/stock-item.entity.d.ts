import { StockMovement } from './stock-movement.entity';
export declare enum StockStatus {
    ACTIVE = "active",
    INACTIVE = "inactive",
    DISCONTINUED = "discontinued"
}
export declare class StockItem {
    id: string;
    sku: string;
    name: string;
    description: string;
    quantity: number;
    reorderLevel: number;
    unitCost: number;
    salePrice: number;
    category: string;
    location: string;
    status: StockStatus;
    createdAt: Date;
    updatedAt: Date;
    movements: StockMovement[];
}
