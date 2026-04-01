import { Stock } from './stock.entity';
export declare enum MovementType {
    INBOUND = "inbound",
    OUTBOUND = "outbound",
    ADJUSTMENT = "adjustment",
    RETURN = "return"
}
export declare class StockMovement {
    id: string;
    movementType: MovementType;
    quantity: number;
    reference: string;
    notes: string;
    createdAt: Date;
    stock: Stock;
    stockId: string;
}
