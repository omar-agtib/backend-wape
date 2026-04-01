import { Entity, Column, Index } from 'typeorm';
import { BaseEntity } from './base.entity';

@Entity('tools')
@Index(['category'])
export class Tool extends BaseEntity {
  @Column({ type: 'varchar', length: 255 })
  name!: string;

  @Column({ type: 'text', nullable: true })
  description!: string;

  @Column({ type: 'varchar', length: 100 })
  category!: string;

  @Column({ type: 'varchar', nullable: true })
  url!: string;

  @Column({ type: 'varchar', nullable: true })
  icon!: string;

  @Column({ type: 'varchar', length: 50, nullable: true })
  status!: string;

  @Column({ type: 'int', default: 0 })
  usageCount!: number;

  @Column({ type: 'decimal', precision: 15, scale: 2, nullable: true })
  cost!: number;

  @Column({ type: 'simple-array', nullable: true })
  tags!: string[];
}
