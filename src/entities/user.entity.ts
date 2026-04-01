import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  OneToMany,
  Index,
  BeforeInsert,
  BeforeUpdate,
} from 'typeorm';
import * as bcrypt from 'bcryptjs';
import { Exclude } from 'class-transformer';
import { Project } from './project.entity';
import { Task } from './task.entity';
import { PersonnelAssignment } from './personnel-assignment.entity';
import { Invoice } from './invoice.entity';
import { Personnel } from './personnel.entity';

export enum UserRole {
  ADMIN = 'admin',
  MANAGER = 'manager',
  EMPLOYEE = 'employee',
  VIEWER = 'viewer',
}

@Entity('users')
@Index('idx_email', ['email'], { unique: true })
@Index('idx_status', ['status'])
export class User {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ type: 'varchar', length: 255 })
  firstName!: string;

  @Column({ type: 'varchar', length: 255 })
  lastName!: string;

  @Column({ type: 'varchar', length: 255, unique: true })
  email!: string;

  @Column({ type: 'varchar' })
  @Exclude()
  password!: string;

  @Column({ type: 'enum', enum: UserRole, default: UserRole.EMPLOYEE })
  role!: UserRole;

  @Column({ type: 'varchar', length: 20, nullable: true })
  phone!: string;

  @Column({ type: 'varchar', nullable: true })
  avatar!: string;

  @Column({ type: 'text', nullable: true })
  bio!: string;

  @Column({ type: 'varchar', default: 'active' })
  status!: string;

  @Column({ type: 'timestamp', nullable: true })
  lastLogin!: Date;

  @CreateDateColumn()
  createdAt!: Date;

  @UpdateDateColumn()
  updatedAt!: Date;

  // Relations
  @OneToMany(() => Project, (project) => project.createdBy)
  projectsCreated!: Project[];

  @OneToMany(() => Project, (project) => project.assignedTo)
  projectsAssigned!: Project[];

  @OneToMany(() => Task, (task) => task.assignedTo)
  tasksAssigned!: Task[];

  @OneToMany(() => PersonnelAssignment, (assignment) => assignment.user)
  personnelAssignments!: PersonnelAssignment[];

  @OneToMany(() => Invoice, (invoice) => invoice.createdBy)
  invoicesCreated!: Invoice[];

  // ← Add this relation to fix Personnel error
  @OneToMany(() => Personnel, (personnel) => personnel.user)
  personnelRecords!: Personnel[];

  // Hooks for password hashing
  @BeforeInsert()
  async hashPassword() {
    if (this.password) {
      const salt = await bcrypt.genSalt(10);
      this.password = await bcrypt.hash(this.password, salt);
    }
  }

  @BeforeUpdate()
  async hashPasswordOnUpdate() {
    if (this.password && !this.password.startsWith('$2a$') && !this.password.startsWith('$2b$')) {
      const salt = await bcrypt.genSalt(10);
      this.password = await bcrypt.hash(this.password, salt);
    }
  }

  // Utility functions
  async validatePassword(password: string): Promise<boolean> {
    return bcrypt.compare(password, this.password);
  }

  getFullName(): string {
    return `${this.firstName} ${this.lastName}`;
  }
}
