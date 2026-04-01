import { Project } from './project.entity';
import { Task } from './task.entity';
import { PersonnelAssignment } from './personnel-assignment.entity';
import { Invoice } from './invoice.entity';
import { Personnel } from './personnel.entity';
export declare enum UserRole {
    ADMIN = "admin",
    MANAGER = "manager",
    EMPLOYEE = "employee",
    VIEWER = "viewer"
}
export declare class User {
    id: string;
    firstName: string;
    lastName: string;
    email: string;
    password: string;
    role: UserRole;
    phone: string;
    avatar: string;
    bio: string;
    status: string;
    lastLogin: Date;
    createdAt: Date;
    updatedAt: Date;
    projectsCreated: Project[];
    projectsAssigned: Project[];
    tasksAssigned: Task[];
    personnelAssignments: PersonnelAssignment[];
    invoicesCreated: Invoice[];
    personnelRecords: Personnel[];
    hashPassword(): Promise<void>;
    hashPasswordOnUpdate(): Promise<void>;
    validatePassword(password: string): Promise<boolean>;
    getFullName(): string;
}
