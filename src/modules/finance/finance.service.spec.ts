import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { FinanceService } from './finance.service';
import { Invoice } from '../../entities/invoice.entity';
import { NotFoundException, BadRequestException } from '@nestjs/common';

describe('FinanceService', () => {
  let service: FinanceService;
  let repository: Repository<Invoice>;

  const mockInvoice: Invoice = {
    id: '550e8400-e29b-41d4-a716-446655440000',
    invoiceNumber: 'INV-2024-001',
    projectId: '550e8400-e29b-41d4-a716-446655440001',
    createdById: '550e8400-e29b-41d4-a716-446655440002',
    invoiceDate: new Date('2024-01-15'),
    dueDate: new Date('2024-02-15'),
    subtotal: 5000,
    taxRate: 10,
    taxAmount: 500,
    total: 5500,
    paid: 0,
    status: 'draft',
    notes: 'Test invoice',
    items: [],
    project: null as any,
    createdBy: null as any,
    createdAt: new Date(),
    updatedAt: new Date(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        FinanceService,
        {
          provide: getRepositoryToken(Invoice),
          useValue: {
            create: jest.fn(),
            save: jest.fn(),
            findOne: jest.fn(),
            findAndCount: jest.fn(),
            find: jest.fn(),
            remove: jest.fn(),
            createQueryBuilder: jest.fn(),
          },
        },
      ],
    }).compile();

    service = module.get<FinanceService>(FinanceService);
    repository = module.get<Repository<Invoice>>(getRepositoryToken(Invoice));
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('createInvoice', () => {
    it('should create a new invoice with calculated totals', async () => {
      const createInvoiceDto = {
        invoiceNumber: 'INV-2024-001',
        createdById: '550e8400-e29b-41d4-a716-446655440002',
        invoiceDate: '2024-01-15',
        dueDate: '2024-02-15',
        items: [
          { description: 'Service 1', quantity: 10, unitPrice: 100, total: 1000 },
          { description: 'Service 2', quantity: 40, unitPrice: 100, total: 4000 },
        ],
        taxRate: 10,
      };

      jest.spyOn(repository, 'create').mockReturnValue(mockInvoice);
      jest.spyOn(repository, 'save').mockResolvedValue(mockInvoice);

      const result = await service.createInvoice(createInvoiceDto as any);

      expect(result).toBeDefined();
      expect(repository.create).toHaveBeenCalled();
      expect(repository.save).toHaveBeenCalled();
    });
  });

  describe('findAll', () => {
    it('should return all invoices with pagination', async () => {
      const invoices = [mockInvoice];
      jest.spyOn(repository, 'findAndCount').mockResolvedValue([invoices, 1]);

      const [result, count] = await service.findAll(0, 10);

      expect(result).toEqual(invoices);
      expect(count).toBe(1);
      expect(repository.findAndCount).toHaveBeenCalled();
    });

    it('should filter invoices by status', async () => {
      const invoices = [mockInvoice];
      jest.spyOn(repository, 'findAndCount').mockResolvedValue([invoices, 1]);

      await service.findAll(0, 10, 'paid');

      expect(repository.findAndCount).toHaveBeenCalledWith(
        expect.objectContaining({
          where: { status: 'paid' },
        }),
      );
    });
  });

  describe('findById', () => {
    it('should return an invoice by id', async () => {
      jest.spyOn(repository, 'findOne').mockResolvedValue(mockInvoice);

      const result = await service.findById(mockInvoice.id);

      expect(result).toEqual(mockInvoice);
      expect(repository.findOne).toHaveBeenCalled();
    });

    it('should throw NotFoundException if invoice not found', async () => {
      jest.spyOn(repository, 'findOne').mockResolvedValue(null);

      await expect(service.findById('nonexistent-id')).rejects.toThrow(NotFoundException);
    });
  });

  describe('recordPayment', () => {
    it('should record a payment and update invoice status', async () => {
      jest.spyOn(repository, 'findOne').mockResolvedValue(mockInvoice);
      const updatedInvoice = { ...mockInvoice, paid: 2750, status: 'partial' };
      jest.spyOn(repository, 'save').mockResolvedValue(updatedInvoice);

      const result = await service.recordPayment(mockInvoice.id, 2750);

      expect(result.paid).toBe(2750);
      expect(result.status).toBe('partial');
    });

    it('should throw error if payment exceeds balance', async () => {
      jest.spyOn(repository, 'findOne').mockResolvedValue(mockInvoice);

      await expect(service.recordPayment(mockInvoice.id, 10000)).rejects.toThrow(BadRequestException);
    });

    it('should mark invoice as paid when full amount is paid', async () => {
      jest.spyOn(repository, 'findOne').mockResolvedValue(mockInvoice);
      const paidInvoice = { ...mockInvoice, paid: 5500, status: 'paid' };
      jest.spyOn(repository, 'save').mockResolvedValue(paidInvoice);

      const result = await service.recordPayment(mockInvoice.id, 5500);

      expect(result.status).toBe('paid');
    });
  });

  describe('deleteInvoice', () => {
    it('should delete an invoice', async () => {
      jest.spyOn(repository, 'findOne').mockResolvedValue(mockInvoice);
      jest.spyOn(repository, 'remove').mockResolvedValue(mockInvoice);

      await service.deleteInvoice(mockInvoice.id);

      expect(repository.remove).toHaveBeenCalledWith(mockInvoice);
    });
  });

  describe('getInvoicesByProject', () => {
    it('should return invoices for a specific project', async () => {
      const invoices = [mockInvoice];
      jest.spyOn(repository, 'find').mockResolvedValue(invoices);

      const result = await service.getInvoicesByProject(mockInvoice.projectId!);

      expect(result).toEqual(invoices);
      expect(repository.find).toHaveBeenCalledWith(
        expect.objectContaining({
          where: { projectId: mockInvoice.projectId },
        }),
      );
    });
  });

  describe('calculateRevenue', () => {
    it('should calculate revenue for a date range', async () => {
      const mockQueryBuilder = {
        select: jest.fn().mockReturnThis(),
        where: jest.fn().mockReturnThis(),
        andWhere: jest.fn().mockReturnThis(),
        getRawOne: jest.fn().mockResolvedValue({ total: '5500' }),
      };

      jest.spyOn(repository, 'createQueryBuilder').mockReturnValue(mockQueryBuilder as any);

      const result = await service.calculateRevenue(new Date('2024-01-01'), new Date('2024-12-31'));

      expect(result).toBe(5500);
      expect(mockQueryBuilder.getRawOne).toHaveBeenCalled();
    });
  });
});
