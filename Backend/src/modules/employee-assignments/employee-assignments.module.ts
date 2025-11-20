import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { EmployeeAssignment } from '../../entities/employee-assignment.entity';
import { EmployeeAssignmentsService } from './employee-assignments.service';
import { EmployeeAssignmentsController } from './employee-assignments.controller';

@Module({
  imports: [TypeOrmModule.forFeature([EmployeeAssignment])],
  providers: [EmployeeAssignmentsService],
  controllers: [EmployeeAssignmentsController],
  exports: [EmployeeAssignmentsService],
})
export class EmployeeAssignmentsModule {}
