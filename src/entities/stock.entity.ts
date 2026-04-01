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

@Entity('stocks')
@Index('idx_sku', ['sku'], { unique: true })
@Index('idx_status', ['status'])
export class Stock {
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
  minimumQuantity!: number;

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  unitPrice!: number;

  @Column({ type: 'varchar', length: 100, nullable: true })
  category!: string;

  @Column({ type: 'varchar', length: 100, nullable: true })
  supplier!: string;

  @Column({ type: 'text', nullable: true })
  notes!: string;

  @Column({ type: 'enum', enum: StockStatus, default: StockStatus.ACTIVE })
  status!: StockStatus;

  // Relations
  @OneToMany(() => StockMovement, (movement) => movement.stock, { cascade: true })
  movements!: StockMovement[];

  @CreateDateColumn()
  createdAt!: Date;

  @UpdateDateColumn()
  updatedAt!: Date;
}
