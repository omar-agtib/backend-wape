import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  OneToMany,
  Index,
  JoinColumn,
} from 'typeorm';
import { User } from './user.entity';
import { Task } from './task.entity';
import { ProjectArticle } from './project-article.entity';
import { Invoice } from './invoice.entity';
import { Attachment } from './attachment.entity';

export enum ProjectStatus {
  PLANNING = 'planning',
  IN_PROGRESS = 'in_progress',
  ON_HOLD = 'on_hold',
  COMPLETED = 'completed',
  CANCELLED = 'cancelled',
}

@Entity('projects')
@Index('idx_status', ['status'])
@Index('idx_created_by', ['createdById'])
export class Project {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ type: 'varchar', length: 255 })
  name!: string;

  @Column({ type: 'text', nullable: true })
  description!: string;

  @Column({ type: 'enum', enum: ProjectStatus, default: ProjectStatus.PLANNING })
  status!: ProjectStatus;

  @Column({ type: 'date' })
  startDate!: Date;

  @Column({ type: 'date', nullable: true })
  endDate!: Date;

  @Column({ type: 'decimal', precision: 10, scale: 2, default: 0 })
  budget!: number;

  @Column({ type: 'varchar', nullable: true })
  location!: string;

  @Column({ type: 'simple-array', nullable: true })
  tags!: string[];

  @Column({ type: 'integer', default: 0 })
  progress!: number;

  @CreateDateColumn()
  createdAt!: Date;

  @UpdateDateColumn()
  updatedAt!: Date;

  // Relations
  @ManyToOne(() => User, (user) => user.projectsCreated)
  @JoinColumn({ name: 'createdById' })
  createdBy!: User;

  @Column('uuid')
  createdById!: string;

  @ManyToOne(() => User, (user) => user.projectsAssigned, { nullable: true })
  @JoinColumn({ name: 'assignedToId' })
  assignedTo!: User;

  @Column('uuid', { nullable: true })
  assignedToId!: string;

  @OneToMany(() => Task, (task) => task.project, { cascade: true })
  tasks!: Task[];

  @OneToMany(() => ProjectArticle, (article) => article.project, { cascade: true })
  articles!: ProjectArticle[];

  @OneToMany(() => Invoice, (invoice) => invoice.project)
  invoices!: Invoice[];

  @OneToMany(() => Attachment, (attachment) => attachment.project, { cascade: true })
  attachments!: Attachment[];
}
