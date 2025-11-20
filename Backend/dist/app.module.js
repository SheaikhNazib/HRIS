"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppModule = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const data_source_1 = require("./data-source");
const employees_module_1 = require("./modules/employees/employees.module");
const departments_module_1 = require("./modules/departments/departments.module");
const attendance_module_1 = require("./modules/attendance/attendance.module");
const shifts_module_1 = require("./modules/shifts/shifts.module");
const designations_module_1 = require("./modules/designations/designations.module");
const assets_module_1 = require("./modules/assets/assets.module");
const leave_types_module_1 = require("./modules/leave-types/leave-types.module");
const leave_requests_module_1 = require("./modules/leave-requests/leave-requests.module");
const employee_documents_module_1 = require("./modules/employee-documents/employee-documents.module");
const payroll_module_1 = require("./modules/payroll/payroll.module");
const employee_assignments_module_1 = require("./modules/employee-assignments/employee-assignments.module");
let AppModule = class AppModule {
};
exports.AppModule = AppModule;
exports.AppModule = AppModule = __decorate([
    (0, common_1.Module)({
        imports: [
            typeorm_1.TypeOrmModule.forRoot(data_source_1.dataSourceOptions),
            employees_module_1.EmployeesModule,
            departments_module_1.DepartmentsModule,
            attendance_module_1.AttendanceModule,
            shifts_module_1.ShiftsModule,
            designations_module_1.DesignationsModule,
            assets_module_1.AssetsModule,
            leave_types_module_1.LeaveTypesModule,
            leave_requests_module_1.LeaveRequestsModule,
            employee_documents_module_1.EmployeeDocumentsModule,
            payroll_module_1.PayrollModule,
            employee_assignments_module_1.EmployeeAssignmentsModule,
        ],
    })
], AppModule);
