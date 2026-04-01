export declare class InvoiceItemDto {
    description: string;
    quantity: number;
    unitPrice: number;
    total: number;
}
export declare class CreateInvoiceDto {
    invoiceNumber: string;
    projectId?: string;
    createdById: string;
    invoiceDate: string;
    dueDate: string;
    items: InvoiceItemDto[];
    taxRate: number;
    notes?: string;
}
