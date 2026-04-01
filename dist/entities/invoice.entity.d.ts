import { User } from './user.entity';
import { Project } from './project.entity';
import { InvoiceItem } from './invoice-item.entity';
export declare enum InvoiceStatus {
    DRAFT = "draft",
    SENT = "sent",
    PAID = "paid",
    PARTIAL = "partial",
    OVERDUE = "overdue",
    CANCELLED = "cancelled"
}
export declare class Invoice {
    id: string;
    invoiceNumber: string;
    status: InvoiceStatus;
    issueDate: Date;
    dueDate: Date;
    paidDate: Date;
    customerName: string;
    customerEmail: string;
    customerAddress: string;
    subtotal: number;
    taxAmount: number;
    taxRate: number;
    total: number;
    amountPaid: number;
    notes: string;
    terms: string;
    createdAt: Date;
    updatedAt: Date;
    createdBy: User;
    createdById: string;
    project: Project;
    projectId: string;
    lineItems: InvoiceItem[];
}
