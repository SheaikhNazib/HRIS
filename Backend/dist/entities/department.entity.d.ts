import { EmployeePosition } from './employee-position.entity';
export declare class Department {
    id: number;
    name: string;
    code?: string;
    description?: string;
    head_id?: number;
    positions?: EmployeePosition[];
}
