// src/modules/finance/finance.service.ts
import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Between, Repository } from 'typeorm';
import { Invoice, InvoiceStatus } from 'src/entities/invoice.entity';
import { InvoiceLineItem } from 'src/entities/invoice-line-item.entity';
import { CreateInvoiceDto } from './dtos/create-invoice.dto';
import { UpdateInvoiceDto } from './dtos/update-invoice.dto';

@Injectable()
export class FinanceService {
  constructor(
    @InjectRepository(Invoice)
    private readonly invoiceRepository: Repository<Invoice>,
    @InjectRepository(InvoiceLineItem)
    private readonly lineItemRepository: Repository<InvoiceLineItem>,
  ) {}

  // ✅ FIX 1: accept CreateInvoiceDto directly; convert string → Date here
  async createInvoice(data: CreateInvoiceDto): Promise<Invoice> {
    const invoice = this.invoiceRepository.create({
      ...data,
      dueDate: new Date(data.dueDate), // string → Date
    });
    invoice.invoiceNumber = `INV-${Date.now()}`;
    return this.invoiceRepository.save(invoice);
  }

  // ✅ FIX 2: renamed from findAllInvoices → findAll; added status filter
  async findAll(skip = 0, take = 10, status?: string): Promise<[Invoice[], number]> {
    return this.invoiceRepository.findAndCount({
      skip: Number(skip),
      take: Number(take),
      where: status ? { status: status as InvoiceStatus } : {},
      relations: ['createdBy', 'project', 'lineItems'],
      order: { issueDate: 'DESC' },
    });
  }

  // ✅ FIX 3: renamed from findInvoiceById → findById
  async findById(id: string): Promise<Invoice> {
    const invoice = await this.invoiceRepository.findOne({
      where: { id },
      relations: ['createdBy', 'project', 'lineItems'],
    });
    if (!invoice) throw new NotFoundException(`Invoice not found`);
    return invoice;
  }

  // ✅ FIX 4: new method — was missing entirely
  async findByInvoiceNumber(invoiceNumber: string): Promise<Invoice> {
    const invoice = await this.invoiceRepository.findOne({
      where: { invoiceNumber },
      relations: ['createdBy', 'project', 'lineItems'],
    });
    if (!invoice) throw new NotFoundException(`Invoice not found`);
    return invoice;
  }

  // ✅ FIX 5: accept UpdateInvoiceDto directly; convert string → Date
  async updateInvoice(id: string, data: UpdateInvoiceDto): Promise<Invoice> {
    const update = {
      ...data,
      ...(data.dueDate ? { dueDate: new Date(data.dueDate) } : {}),
    };
    await this.invoiceRepository.update(id, update);
    return this.findById(id);
  }

  // ✅ FIX 6: new method — was missing entirely
  async recordPayment(id: string, amount: number): Promise<Invoice> {
    const invoice = await this.findById(id);
    if (amount <= 0) throw new BadRequestException('Payment amount must be positive');

    invoice.amountPaid = (Number(invoice.amountPaid) || 0) + amount;

    if (invoice.amountPaid >= Number(invoice.total)) {
      invoice.status = InvoiceStatus.PAID;
    } else if (invoice.amountPaid > 0) {
      invoice.status = InvoiceStatus.PARTIAL; // add PARTIAL to your enum if needed
    }

    return this.invoiceRepository.save(invoice);
  }

  async deleteInvoice(id: string): Promise<void> {
    const invoice = await this.findById(id);
    await this.invoiceRepository.remove(invoice);
  }

  // ✅ FIX 7: new method — was missing entirely
  async getInvoicesByProject(projectId: string): Promise<Invoice[]> {
    return this.invoiceRepository.find({
      where: { project: { id: projectId } },
      relations: ['createdBy', 'project', 'lineItems'],
      order: { issueDate: 'DESC' },
    });
  }

  // ✅ FIX 8: new method — was missing entirely
  async calculateRevenue(startDate: Date, endDate: Date): Promise<{ revenue: number }> {
    const invoices = await this.invoiceRepository.find({
      where: {
        status: InvoiceStatus.PAID,
        issueDate: Between(startDate, endDate),
      },
    });
    const revenue = invoices.reduce((sum, inv) => sum + Number(inv.total), 0);
    return { revenue };
  }

  // — unchanged helpers below —
  async calculateInvoiceTotal(invoiceId: string): Promise<number> {
    const invoice = await this.findById(invoiceId);
    const subtotal = invoice.lineItems.reduce((sum, item) => sum + Number(item.total), 0);
    return subtotal + subtotal * (invoice.taxRate / 100);
  }

  async addLineItem(invoiceId: string, item: Partial<InvoiceLineItem>): Promise<InvoiceLineItem> {
    await this.findById(invoiceId); // validates existence
    const lineItem = this.lineItemRepository.create({ ...item, invoiceId });
    return this.lineItemRepository.save(lineItem);
  }

  async getFinancialSummary() {
    const invoices = await this.invoiceRepository.find();
    const totalRevenue = invoices.reduce((sum, inv) => sum + Number(inv.total), 0);
    const paidAmount = invoices
      .filter((inv) => inv.status === InvoiceStatus.PAID)
      .reduce((sum, inv) => sum + Number(inv.total), 0);
    return {
      totalRevenue,
      paidAmount,
      pendingAmount: totalRevenue - paidAmount,
      invoiceCount: invoices.length,
    };
  }
}
