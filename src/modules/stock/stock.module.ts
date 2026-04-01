import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { StockItem } from 'src/entities/stock-item.entity';
import { StockMovement } from 'src/entities/stock-movement.entity';
import { StockService } from './stock.service';

@Module({
  imports: [TypeOrmModule.forFeature([StockItem, StockMovement])],
  providers: [StockService],
  exports: [StockService],
})
export class StockModule {}
