import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PersonnelAssignment } from 'src/entities/personnel-assignment.entity';

@Injectable()
export class PersonnelService {
  constructor(
    @InjectRepository(PersonnelAssignment)
    private readonly personnelRepository: Repository<PersonnelAssignment>,
  ) {}

  async create(data: Partial<PersonnelAssignment>): Promise<PersonnelAssignment> {
    const personnel = this.personnelRepository.create(data);
    return this.personnelRepository.save(personnel);
  }

  async findAll(skip = 0, take = 10): Promise<[PersonnelAssignment[], number]> {
    return this.personnelRepository.findAndCount({
      skip,
      take,
      relations: ['user'],
      order: { createdAt: 'DESC' },
    });
  }

  async findById(id: string): Promise<PersonnelAssignment> {
    const personnel = await this.personnelRepository.findOne({
      where: { id },
      relations: ['user'],
    });
    if (!personnel) throw new NotFoundException(`Personnel not found`);
    return personnel;
  }

  async update(id: string, data: Partial<PersonnelAssignment>): Promise<PersonnelAssignment> {
    await this.personnelRepository.update(id, data);
    return this.findById(id);
  }

  async delete(id: string): Promise<void> {
    const personnel = await this.findById(id);
    await this.personnelRepository.remove(personnel);
  }

  async findByUserId(userId: string): Promise<PersonnelAssignment[]> {
    return this.personnelRepository.find({
      where: { userId },
      relations: ['user'],
    });
  }

  async findByDepartment(department: string): Promise<PersonnelAssignment[]> {
    return this.personnelRepository.find({
      where: { department },
      relations: ['user'],
    });
  }
}
