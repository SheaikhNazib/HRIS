import { Employee } from './employee.entity';
import { Department } from './department.entity';
import { Designation } from './designation.entity';
export declare class EmployeePosition {
    id: number;
    employee: Employee;
    department?: Department;
    designation?: Designation;
    employment_type?: string;
    job_grade?: string;
    reports_to?: number;
    effective_from?: string;
    effective_to?: string;
}
