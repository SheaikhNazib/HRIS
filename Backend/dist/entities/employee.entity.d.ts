import { EmployeePosition } from './employee-position.entity';
export declare class Employee {
    employee_id: number;
    user_id?: number;
    employee_code?: string;
    first_name?: string;
    last_name?: string;
    gender?: string;
    dob?: string;
    marital_status?: string;
    phone?: string;
    email?: string;
    office_email?: string;
    personal_email?: string;
    national_id?: string;
    passport_no?: string;
    blood_group?: string;
    joining_date?: string;
    confirmation_date?: string;
    created_at?: string;
    updated_at?: string;
    status: string;
    profile_image?: string;
    positions?: EmployeePosition[];
}
