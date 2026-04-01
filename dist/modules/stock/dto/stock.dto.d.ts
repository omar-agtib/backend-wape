export declare class CreateStockDto {
    sku: string;
    name: string;
    description?: string;
    category: string;
    quantity: number;
    minimumQuantity?: number;
    maximumQuantity?: number;
    unitPrice: number;
    sellingPrice?: number;
    supplier?: string;
    location?: string;
}
export declare class UpdateStockDto {
    name?: string;
    description?: string;
    category?: string;
    quantity?: number;
    minimumQuantity?: number;
    maximumQuantity?: number;
    unitPrice?: number;
    sellingPrice?: number;
    supplier?: string;
    location?: string;
}
