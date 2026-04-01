import { Repository } from 'typeorm';
import { PersonnelAssignment } from 'src/entities/personnel-assignment.entity';
export declare class PersonnelService {
    private readonly personnelRepository;
    constructor(personnelRepository: Repository<PersonnelAssignment>);
    create(data: Partial<PersonnelAssignment>): Promise<PersonnelAssignment>;
    findAll(skip?: number, take?: number): Promise<[PersonnelAssignment[], number]>;
    findById(id: string): Promise<PersonnelAssignment>;
    update(id: string, data: Partial<PersonnelAssignment>): Promise<PersonnelAssignment>;
    delete(id: string): Promise<void>;
    findByUserId(userId: string): Promise<PersonnelAssignment[]>;
    findByDepartment(department: string): Promise<PersonnelAssignment[]>;
}
