import { StockMovement } from './stock-movement.entity';
export declare enum StockStatus {
    ACTIVE = "active",
    INACTIVE = "inactive",
    DISCONTINUED = "discontinued"
}
export declare class Stock {
    id: string;
    sku: string;
    name: string;
    description: string;
    quantity: number;
    minimumQuantity: number;
    unitPrice: number;
    category: string;
    supplier: string;
    notes: string;
    status: StockStatus;
    movements: StockMovement[];
    createdAt: Date;
    updatedAt: Date;
}
