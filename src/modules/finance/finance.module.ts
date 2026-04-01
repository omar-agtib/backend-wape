import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Invoice } from 'src/entities/invoice.entity';
import { InvoiceLineItem } from 'src/entities/invoice-line-item.entity';
import { FinanceService } from './finance.service';

@Module({
  imports: [TypeOrmModule.forFeature([Invoice, InvoiceLineItem])],
  providers: [FinanceService],
  exports: [FinanceService],
})
export class FinanceModule {}
