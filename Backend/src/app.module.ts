import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { dataSourceOptions } from './data-source';
import { EmployeesModule } from './modules/employees/employees.module';
import { DepartmentsModule } from './modules/departments/departments.module';
import { AttendanceModule } from './modules/attendance/attendance.module';
import { ShiftsModule } from './modules/shifts/shifts.module';
import { DesignationsModule } from './modules/designations/designations.module';
import { AssetsModule } from './modules/assets/assets.module';
import { LeaveTypesModule } from './modules/leave-types/leave-types.module';
import { LeaveRequestsModule } from './modules/leave-requests/leave-requests.module';
import { EmployeeDocumentsModule } from './modules/employee-documents/employee-documents.module';
import { PayrollModule } from './modules/payroll/payroll.module';
import { EmployeeAssignmentsModule } from './modules/employee-assignments/employee-assignments.module';

@Module({
  imports: [
    TypeOrmModule.forRoot(dataSourceOptions),
    EmployeesModule,
    DepartmentsModule,
    AttendanceModule,
    ShiftsModule,
    DesignationsModule,
    AssetsModule,
    LeaveTypesModule,
    LeaveRequestsModule,
    EmployeeDocumentsModule,
    PayrollModule,
    EmployeeAssignmentsModule,
  ],
})
export class AppModule {}
