import { EmployeeAssignmentsService } from './employee-assignments.service';
export declare class EmployeeAssignmentsController {
    private readonly svc;
    constructor(svc: EmployeeAssignmentsService);
    create(dto: any): Promise<import("../../entities/employee-assignment.entity").EmployeeAssignment[]>;
    findAll(): Promise<import("../../entities/employee-assignment.entity").EmployeeAssignment[]>;
    findOne(id: string): Promise<import("../../entities/employee-assignment.entity").EmployeeAssignment>;
    update(id: string, dto: any): Promise<import("../../entities/employee-assignment.entity").EmployeeAssignment>;
    remove(id: string): Promise<void>;
}
