import { Invoice } from './invoice.entity';
export declare class InvoiceLineItem {
    id: string;
    description: string;
    quantity: number;
    unitPrice: number;
    total: number;
    invoice: Invoice;
    invoiceId: string;
}
