import { FinanceService } from './finance.service';
import { CreateInvoiceDto } from './dtos/create-invoice.dto';
import { UpdateInvoiceDto } from './dtos/update-invoice.dto';
export declare class FinanceController {
    private readonly financeService;
    constructor(financeService: FinanceService);
    createInvoice(createInvoiceDto: CreateInvoiceDto): Promise<import("../../entities/invoice.entity").Invoice>;
    findAll(skip?: number, take?: number, status?: string): Promise<[import("../../entities/invoice.entity").Invoice[], number]>;
    findById(id: string): Promise<import("../../entities/invoice.entity").Invoice>;
    findByInvoiceNumber(invoiceNumber: string): Promise<import("../../entities/invoice.entity").Invoice>;
    updateInvoice(id: string, updateInvoiceDto: UpdateInvoiceDto): Promise<import("../../entities/invoice.entity").Invoice>;
    recordPayment(id: string, body: {
        amount: number;
    }): Promise<import("../../entities/invoice.entity").Invoice>;
    deleteInvoice(id: string): Promise<void>;
    getInvoicesByProject(projectId: string): Promise<import("../../entities/invoice.entity").Invoice[]>;
    calculateRevenue(startDate: string, endDate: string): Promise<{
        revenue: number;
    }>;
}
