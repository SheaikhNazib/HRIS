import { Employee } from './employee.entity';
export declare class DailyAttendance {
    id: number;
    employee: Employee;
    date?: string;
    check_in?: string;
    check_out?: string;
    total_hours?: number;
    late_minutes?: number;
    overtime_minutes?: number;
    status?: string;
}
