import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PersonnelAssignment } from 'src/entities/personnel-assignment.entity';
import { PersonnelService } from './personnel.service';

@Module({
  imports: [TypeOrmModule.forFeature([PersonnelAssignment])],
  providers: [PersonnelService],
  exports: [PersonnelService],
})
export class PersonnelModule {}
