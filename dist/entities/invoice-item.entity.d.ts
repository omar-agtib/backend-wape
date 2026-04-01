import { Invoice } from './invoice.entity';
export declare class InvoiceItem {
    id: string;
    invoice: Invoice;
    invoiceId: string;
    description: string;
    quantity: number;
    unitPrice: number;
    total: number;
}
