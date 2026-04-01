"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.FinanceService = void 0;
// src/modules/finance/finance.service.ts
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const invoice_entity_1 = require("../../entities/invoice.entity");
const invoice_line_item_entity_1 = require("../../entities/invoice-line-item.entity");
let FinanceService = class FinanceService {
    constructor(invoiceRepository, lineItemRepository) {
        this.invoiceRepository = invoiceRepository;
        this.lineItemRepository = lineItemRepository;
    }
    // ✅ FIX 1: accept CreateInvoiceDto directly; convert string → Date here
    async createInvoice(data) {
        const invoice = this.invoiceRepository.create({
            ...data,
            dueDate: new Date(data.dueDate), // string → Date
        });
        invoice.invoiceNumber = `INV-${Date.now()}`;
        return this.invoiceRepository.save(invoice);
    }
    // ✅ FIX 2: renamed from findAllInvoices → findAll; added status filter
    async findAll(skip = 0, take = 10, status) {
        return this.invoiceRepository.findAndCount({
            skip: Number(skip),
            take: Number(take),
            where: status ? { status: status } : {},
            relations: ['createdBy', 'project', 'lineItems'],
            order: { issueDate: 'DESC' },
        });
    }
    // ✅ FIX 3: renamed from findInvoiceById → findById
    async findById(id) {
        const invoice = await this.invoiceRepository.findOne({
            where: { id },
            relations: ['createdBy', 'project', 'lineItems'],
        });
        if (!invoice)
            throw new common_1.NotFoundException(`Invoice not found`);
        return invoice;
    }
    // ✅ FIX 4: new method — was missing entirely
    async findByInvoiceNumber(invoiceNumber) {
        const invoice = await this.invoiceRepository.findOne({
            where: { invoiceNumber },
            relations: ['createdBy', 'project', 'lineItems'],
        });
        if (!invoice)
            throw new common_1.NotFoundException(`Invoice not found`);
        return invoice;
    }
    // ✅ FIX 5: accept UpdateInvoiceDto directly; convert string → Date
    async updateInvoice(id, data) {
        const update = {
            ...data,
            ...(data.dueDate ? { dueDate: new Date(data.dueDate) } : {}),
        };
        await this.invoiceRepository.update(id, update);
        return this.findById(id);
    }
    // ✅ FIX 6: new method — was missing entirely
    async recordPayment(id, amount) {
        const invoice = await this.findById(id);
        if (amount <= 0)
            throw new common_1.BadRequestException('Payment amount must be positive');
        invoice.amountPaid = (Number(invoice.amountPaid) || 0) + amount;
        if (invoice.amountPaid >= Number(invoice.total)) {
            invoice.status = invoice_entity_1.InvoiceStatus.PAID;
        }
        else if (invoice.amountPaid > 0) {
            invoice.status = invoice_entity_1.InvoiceStatus.PARTIAL; // add PARTIAL to your enum if needed
        }
        return this.invoiceRepository.save(invoice);
    }
    async deleteInvoice(id) {
        const invoice = await this.findById(id);
        await this.invoiceRepository.remove(invoice);
    }
    // ✅ FIX 7: new method — was missing entirely
    async getInvoicesByProject(projectId) {
        return this.invoiceRepository.find({
            where: { project: { id: projectId } },
            relations: ['createdBy', 'project', 'lineItems'],
            order: { issueDate: 'DESC' },
        });
    }
    // ✅ FIX 8: new method — was missing entirely
    async calculateRevenue(startDate, endDate) {
        const invoices = await this.invoiceRepository.find({
            where: {
                status: invoice_entity_1.InvoiceStatus.PAID,
                issueDate: (0, typeorm_2.Between)(startDate, endDate),
            },
        });
        const revenue = invoices.reduce((sum, inv) => sum + Number(inv.total), 0);
        return { revenue };
    }
    // — unchanged helpers below —
    async calculateInvoiceTotal(invoiceId) {
        const invoice = await this.findById(invoiceId);
        const subtotal = invoice.lineItems.reduce((sum, item) => sum + Number(item.total), 0);
        return subtotal + subtotal * (invoice.taxRate / 100);
    }
    async addLineItem(invoiceId, item) {
        await this.findById(invoiceId); // validates existence
        const lineItem = this.lineItemRepository.create({ ...item, invoiceId });
        return this.lineItemRepository.save(lineItem);
    }
    async getFinancialSummary() {
        const invoices = await this.invoiceRepository.find();
        const totalRevenue = invoices.reduce((sum, inv) => sum + Number(inv.total), 0);
        const paidAmount = invoices
            .filter((inv) => inv.status === invoice_entity_1.InvoiceStatus.PAID)
            .reduce((sum, inv) => sum + Number(inv.total), 0);
        return {
            totalRevenue,
            paidAmount,
            pendingAmount: totalRevenue - paidAmount,
            invoiceCount: invoices.length,
        };
    }
};
exports.FinanceService = FinanceService;
exports.FinanceService = FinanceService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(invoice_entity_1.Invoice)),
    __param(1, (0, typeorm_1.InjectRepository)(invoice_line_item_entity_1.InvoiceLineItem)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository])
], FinanceService);
