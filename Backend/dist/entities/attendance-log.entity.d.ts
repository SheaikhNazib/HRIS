import { Employee } from './employee.entity';
export declare class AttendanceLog {
    id: number;
    employee: Employee;
    datetime?: string;
    type?: string;
    source?: string;
}
