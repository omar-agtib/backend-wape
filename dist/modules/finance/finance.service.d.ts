import { Repository } from 'typeorm';
import { Invoice } from 'src/entities/invoice.entity';
import { InvoiceLineItem } from 'src/entities/invoice-line-item.entity';
import { CreateInvoiceDto } from './dtos/create-invoice.dto';
import { UpdateInvoiceDto } from './dtos/update-invoice.dto';
export declare class FinanceService {
    private readonly invoiceRepository;
    private readonly lineItemRepository;
    constructor(invoiceRepository: Repository<Invoice>, lineItemRepository: Repository<InvoiceLineItem>);
    createInvoice(data: CreateInvoiceDto): Promise<Invoice>;
    findAll(skip?: number, take?: number, status?: string): Promise<[Invoice[], number]>;
    findById(id: string): Promise<Invoice>;
    findByInvoiceNumber(invoiceNumber: string): Promise<Invoice>;
    updateInvoice(id: string, data: UpdateInvoiceDto): Promise<Invoice>;
    recordPayment(id: string, amount: number): Promise<Invoice>;
    deleteInvoice(id: string): Promise<void>;
    getInvoicesByProject(projectId: string): Promise<Invoice[]>;
    calculateRevenue(startDate: Date, endDate: Date): Promise<{
        revenue: number;
    }>;
    calculateInvoiceTotal(invoiceId: string): Promise<number>;
    addLineItem(invoiceId: string, item: Partial<InvoiceLineItem>): Promise<InvoiceLineItem>;
    getFinancialSummary(): Promise<{
        totalRevenue: number;
        paidAmount: number;
        pendingAmount: number;
        invoiceCount: number;
    }>;
}
