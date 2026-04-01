import { User } from './user.entity';
export declare class Personnel {
    id: string;
    user: User;
    userId: string;
    department: string;
    position: string;
    startDate: Date;
    endDate: Date;
    salary: number;
    status: string;
    manager: string;
    notes: string;
    createdAt: Date;
    updatedAt: Date;
}
