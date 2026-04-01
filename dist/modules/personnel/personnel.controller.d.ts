import { PersonnelService } from './personnel.service';
export declare class PersonnelController {
    private readonly personnelService;
    constructor(personnelService: PersonnelService);
    create(data: any): Promise<import("../../entities/personnel-assignment.entity").PersonnelAssignment>;
    findAll(skip?: string, take?: string): Promise<{
        data: import("../../entities/personnel-assignment.entity").PersonnelAssignment[];
        total: number;
    }>;
    findOne(id: string): Promise<import("../../entities/personnel-assignment.entity").PersonnelAssignment>;
    update(id: string, data: any): Promise<import("../../entities/personnel-assignment.entity").PersonnelAssignment>;
    delete(id: string): Promise<void>;
    findByUser(userId: string): Promise<import("../../entities/personnel-assignment.entity").PersonnelAssignment[]>;
    findByDepartment(department: string): Promise<import("../../entities/personnel-assignment.entity").PersonnelAssignment[]>;
}
