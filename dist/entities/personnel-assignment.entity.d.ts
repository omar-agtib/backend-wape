import { User } from './user.entity';
export declare enum EmploymentType {
    FULL_TIME = "full_time",
    PART_TIME = "part_time",
    CONTRACT = "contract",
    TEMPORARY = "temporary"
}
export declare class PersonnelAssignment {
    id: string;
    department: string;
    position: string;
    employmentType: EmploymentType;
    startDate: Date;
    endDate: Date;
    salary: number;
    status: string;
    notes: string;
    createdAt: Date;
    updatedAt: Date;
    user: User;
    userId: string;
}
