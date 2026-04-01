import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  ManyToOne,
  JoinColumn,
  Index,
} from 'typeorm';
import { Stock } from './stock.entity';

export enum MovementType {
  INBOUND = 'inbound',
  OUTBOUND = 'outbound',
  ADJUSTMENT = 'adjustment',
  RETURN = 'return',
}

@Entity('stock_movements')
@Index('idx_stock_id', ['stockId'])
@Index('idx_movement_type', ['movementType'])
@Index('idx_created_at', ['createdAt'])
export class StockMovement {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ type: 'enum', enum: MovementType })
  movementType!: MovementType;

  @Column({ type: 'integer' })
  quantity!: number;

  @Column({ type: 'varchar', nullable: true })
  reference!: string;

  @Column({ type: 'text', nullable: true })
  notes!: string;

  @CreateDateColumn()
  createdAt!: Date;

  // Relations
  @ManyToOne(() => Stock, (stock) => stock.movements, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'stockId' })
  stock!: Stock;

  @Column('uuid')
  stockId!: string;
}
