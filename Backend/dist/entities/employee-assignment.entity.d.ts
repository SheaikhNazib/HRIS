import { Employee } from './employee.entity';
import { Asset } from './asset.entity';
export declare class EmployeeAssignment {
    id: number;
    employee: Employee;
    asset?: Asset;
    assigned_date?: string;
    returned_date?: string;
    condition_on_return?: string;
}
