// src/modules/finance/finance.controller.ts
import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Param,
  Body,
  Query,
  UseGuards,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { FinanceService } from './finance.service';
import { CreateInvoiceDto } from './dtos/create-invoice.dto';
import { UpdateInvoiceDto } from './dtos/update-invoice.dto';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';

@ApiTags('Finance')
@ApiBearerAuth('JWT')
@UseGuards(JwtAuthGuard)
@Controller('v1/finance')
export class FinanceController {
  constructor(private readonly financeService: FinanceService) {}

  @Post('invoices')
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Create a new invoice' })
  createInvoice(@Body() createInvoiceDto: CreateInvoiceDto) {
    return this.financeService.createInvoice(createInvoiceDto);
  }

  @Get('invoices')
  @ApiOperation({ summary: 'Get all invoices with pagination' })
  findAll(@Query('skip') skip = 0, @Query('take') take = 10, @Query('status') status?: string) {
    return this.financeService.findAll(+skip, +take, status);
  }

  @Get('invoices/:id')
  @ApiOperation({ summary: 'Get invoice by ID' })
  findById(@Param('id') id: string) {
    return this.financeService.findById(id);
  }

  @Get('invoices/number/:invoiceNumber')
  @ApiOperation({ summary: 'Get invoice by invoice number' })
  findByInvoiceNumber(@Param('invoiceNumber') invoiceNumber: string) {
    return this.financeService.findByInvoiceNumber(invoiceNumber);
  }

  @Put('invoices/:id')
  @ApiOperation({ summary: 'Update invoice' })
  updateInvoice(@Param('id') id: string, @Body() updateInvoiceDto: UpdateInvoiceDto) {
    return this.financeService.updateInvoice(id, updateInvoiceDto);
  }

  @Post('invoices/:id/payment')
  @ApiOperation({ summary: 'Record payment for invoice' })
  recordPayment(@Param('id') id: string, @Body() body: { amount: number }) {
    return this.financeService.recordPayment(id, body.amount);
  }

  @Delete('invoices/:id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Delete invoice' })
  deleteInvoice(@Param('id') id: string) {
    return this.financeService.deleteInvoice(id);
  }

  @Get('projects/:projectId/invoices')
  @ApiOperation({ summary: 'Get invoices for a project' })
  getInvoicesByProject(@Param('projectId') projectId: string) {
    return this.financeService.getInvoicesByProject(projectId);
  }

  @Get('revenue')
  @ApiOperation({ summary: 'Calculate revenue for date range' })
  calculateRevenue(@Query('startDate') startDate: string, @Query('endDate') endDate: string) {
    return this.financeService.calculateRevenue(new Date(startDate), new Date(endDate));
  }
}
