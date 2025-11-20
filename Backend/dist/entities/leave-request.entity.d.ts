import { Employee } from './employee.entity';
import { LeaveType } from './leave-type.entity';
export declare class LeaveRequest {
    id: number;
    employee: Employee;
    leave_type?: LeaveType;
    start_date?: string;
    end_date?: string;
    reason?: string;
    status?: string;
    approved_by?: number;
    created_at?: string;
}
