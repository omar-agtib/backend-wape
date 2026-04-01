import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  Index,
} from 'typeorm';
import { User } from './user.entity';

@Entity('personnel')
@Index(['user'])
export class Personnel {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @ManyToOne(() => User, (user) => user.personnelRecords, { onDelete: 'CASCADE' })
  user!: User;

  @Column('uuid')
  userId!: string;

  @Column()
  department!: string;

  @Column()
  position!: string;

  @Column({ type: 'date' })
  startDate!: Date;

  @Column({ type: 'date', nullable: true })
  endDate!: Date;

  @Column({ type: 'decimal', precision: 12, scale: 2 })
  salary!: number;

  @Column({ type: 'enum', enum: ['active', 'on-leave', 'inactive'], default: 'active' })
  status!: string;

  @Column({ nullable: true })
  manager!: string;

  @Column({ type: 'text', nullable: true })
  notes!: string;

  @CreateDateColumn()
  createdAt!: Date;

  @UpdateDateColumn()
  updatedAt!: Date;
}
