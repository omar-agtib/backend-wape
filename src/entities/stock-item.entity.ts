import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  OneToMany,
  Index,
} from 'typeorm';
import { StockMovement } from './stock-movement.entity';

export enum StockStatus {
  ACTIVE = 'active',
  INACTIVE = 'inactive',
  DISCONTINUED = 'discontinued',
}

@Entity('stock_items')
@Index('idx_sku', ['sku'], { unique: true })
@Index('idx_status', ['status'])
export class StockItem {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ type: 'varchar', length: 50, unique: true })
  sku!: string;

  @Column({ type: 'varchar', length: 255 })
  name!: string;

  @Column({ type: 'text', nullable: true })
  description!: string;

  @Column({ type: 'integer', default: 0 })
  quantity!: number;

  @Column({ type: 'integer', default: 0 })
  reorderLevel!: number;

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  unitCost!: number;

  @Column({ type: 'decimal', precision: 10, scale: 2, nullable: true })
  salePrice!: number;

  @Column({ type: 'varchar', length: 100, nullable: true })
  category!: string;

  @Column({ type: 'varchar', length: 100, nullable: true })
  location!: string;

  @Column({ type: 'enum', enum: StockStatus, default: StockStatus.ACTIVE })
  status!: StockStatus;

  @CreateDateColumn()
  createdAt!: Date;

  @UpdateDateColumn()
  updatedAt!: Date;

  // Relations
  @OneToMany(() => StockMovement, (movement) => movement.stock, { cascade: true }) // ✅ stockItem → stock
  movements!: StockMovement[];
}
