import { Employee } from './employee.entity';
export declare class EmployeeDocument {
    employee_id: number;
    employee: Employee;
    document_type?: string;
    file_path?: string;
    expiry_date?: string;
    uploaded_at?: string;
}
