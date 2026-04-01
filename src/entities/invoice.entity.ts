import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  OneToMany,
  JoinColumn,
  Index,
} from 'typeorm';
import { User } from './user.entity';
import { Project } from './project.entity';
import { InvoiceItem } from './invoice-item.entity';

export enum InvoiceStatus {
  DRAFT = 'draft',
  SENT = 'sent',
  PAID = 'paid',
  PARTIAL = 'partial',
  OVERDUE = 'overdue',
  CANCELLED = 'cancelled',
}

@Entity('invoices')
@Index('idx_invoice_number', ['invoiceNumber'], { unique: true })
@Index('idx_status', ['status'])
@Index('idx_created_by', ['createdById'])
export class Invoice {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ type: 'varchar', length: 50, unique: true })
  invoiceNumber!: string;

  @Column({ type: 'enum', enum: InvoiceStatus, default: InvoiceStatus.DRAFT })
  status!: InvoiceStatus;

  @Column({ type: 'date' })
  issueDate!: Date;

  @Column({ type: 'date' })
  dueDate!: Date;

  @Column({ type: 'date', nullable: true })
  paidDate!: Date;

  @Column({ type: 'text', nullable: true })
  customerName!: string;

  @Column({ type: 'text', nullable: true })
  customerEmail!: string;

  @Column({ type: 'text', nullable: true })
  customerAddress!: string;

  @Column({ type: 'decimal', precision: 10, scale: 2, default: 0 })
  subtotal!: number;

  @Column({ type: 'decimal', precision: 10, scale: 2, default: 0 })
  taxAmount!: number;

  @Column({ type: 'decimal', precision: 5, scale: 2, default: 0 })
  taxRate!: number;

  @Column({ type: 'decimal', precision: 10, scale: 2, default: 0 })
  total!: number;
  @Column({ type: 'decimal', precision: 10, scale: 2, default: 0 })
  amountPaid!: number;

  @Column({ type: 'text', nullable: true })
  notes!: string;

  @Column({ type: 'text', nullable: true })
  terms!: string;

  @CreateDateColumn()
  createdAt!: Date;

  @UpdateDateColumn()
  updatedAt!: Date;

  // Relations
  @ManyToOne(() => User, (user) => user.invoicesCreated)
  @JoinColumn({ name: 'createdById' })
  createdBy!: User;

  @Column('uuid')
  createdById!: string;

  @ManyToOne(() => Project, (project) => project.invoices, { nullable: true })
  @JoinColumn({ name: 'projectId' })
  project!: Project;

  @Column('uuid', { nullable: true })
  projectId!: string;

  @OneToMany(() => InvoiceItem, (item) => item.invoice, { cascade: true })
  lineItems!: InvoiceItem[];
}
