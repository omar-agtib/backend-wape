import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  ManyToOne,
  JoinColumn,
  Index,
} from 'typeorm';
import { Project } from './project.entity';
import { Task } from './task.entity';

export enum AttachmentType {
  IMAGE = 'image',
  DOCUMENT = 'document',
  VIDEO = 'video',
  AUDIO = 'audio',
  OTHER = 'other',
}

@Entity('attachments')
@Index('idx_project_id', ['projectId'])
@Index('idx_task_id', ['taskId'])
export class Attachment {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ type: 'varchar', length: 255 })
  originalName!: string;

  @Column({ type: 'varchar', length: 255 })
  filename!: string;

  @Column({ type: 'varchar', length: 100 })
  mimeType!: string;

  @Column({ type: 'integer' })
  size!: number;

  @Column({ type: 'varchar', length: 255 })
  url!: string;

  @Column({ type: 'enum', enum: AttachmentType })
  type!: AttachmentType;

  @CreateDateColumn()
  createdAt!: Date;

  // Relations
  @ManyToOne(() => Project, (project) => project.attachments, {
    nullable: true,
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'projectId' })
  project!: Project;

  @Column('uuid', { nullable: true })
  projectId!: string;

  @ManyToOne(() => Task, (task) => task.attachments, {
    nullable: true,
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'taskId' })
  task!: Task;

  @Column('uuid', { nullable: true })
  taskId!: string;
}
