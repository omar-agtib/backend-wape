import { Controller, Get, Post, Body, Param, Put, Delete, UseGuards, Query } from '@nestjs/common';
import { ApiTags, ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { StockService } from './stock.service';
import { CreateStockDto, UpdateStockDto } from './dto/stock.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@ApiTags('Stock')
@Controller('v1/stock')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth('JWT')
export class StockController {
  constructor(private readonly stockService: StockService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new stock item' })
  create(@Body() createStockDto: CreateStockDto) {
    return this.stockService.create(createStockDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all stock items' })
  findAll(@Query('skip') skip: number = 0, @Query('take') take: number = 10) {
    return this.stockService.findAll(skip, take);
  }

  @Get('category/:category')
  @ApiOperation({ summary: 'Get stock items by category' })
  findByCategory(@Param('category') category: string, @Query('skip') skip: number = 0) {
    return this.stockService.findByCategory(category, skip);
  }

  @Get('sku/:sku')
  @ApiOperation({ summary: 'Get stock item by SKU' })
  findBySku(@Param('sku') sku: string) {
    return this.stockService.findBySku(sku);
  }

  @Get('low-stock')
  @ApiOperation({ summary: 'Get low stock items' })
  getLowStock(@Query('limit') limit: number = 10) {
    return this.stockService.getLowStockItems(limit);
  }

  @Get('inventory-value')
  @ApiOperation({ summary: 'Get total inventory value' })
  getInventoryValue() {
    return this.stockService.getInventoryValue();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get stock item by ID' })
  findOne(@Param('id') id: string) {
    return this.stockService.findById(id);
  }

  @Put(':id')
  @ApiOperation({ summary: 'Update stock item' })
  update(@Param('id') id: string, @Body() updateStockDto: UpdateStockDto) {
    return this.stockService.update(id, updateStockDto);
  }

  @Put(':id/quantity')
  @ApiOperation({ summary: 'Update stock quantity' })
  updateQuantity(@Param('id') id: string, @Body() { quantity, isAddition }: { quantity: number; isAddition: boolean }) {
    return this.stockService.updateQuantity(id, quantity, isAddition);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete stock item' })
  delete(@Param('id') id: string) {
    return this.stockService.delete(id);
  }
}
