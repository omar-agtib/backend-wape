import { InvoiceStatus } from '../../../entities/invoice.entity';
export declare class CreateInvoiceDto {
    invoiceNumber: string;
    issueDate: Date;
    dueDate: Date;
    customerName?: string;
    customerEmail?: string;
    customerAddress?: string;
    subtotal?: number;
    taxAmount?: number;
    total?: number;
    notes?: string;
    status?: InvoiceStatus;
}
export declare class UpdateInvoiceDto {
    invoiceNumber?: string;
    issueDate?: Date;
    dueDate?: Date;
    customerName?: string;
    customerEmail?: string;
    customerAddress?: string;
    subtotal?: number;
    taxAmount?: number;
    total?: number;
    notes?: string;
    status?: InvoiceStatus;
}
