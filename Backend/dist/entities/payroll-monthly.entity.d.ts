import { Employee } from './employee.entity';
export declare class PayrollMonthly {
    employee_id: number;
    employee: Employee;
    month?: number;
    year?: number;
    total_days?: number;
    present_days?: number;
    leave_days?: number;
    overtime_hours?: number;
    gross_salary?: number;
    deductions?: number;
}
