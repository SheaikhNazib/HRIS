import { Repository } from 'typeorm';
import { EmployeeDocument } from '../../entities/employee-document.entity';
export declare class EmployeeDocumentsService {
    private repo;
    constructor(repo: Repository<EmployeeDocument>);
    create(dto: Partial<EmployeeDocument>): Promise<EmployeeDocument[]>;
    findAll(): Promise<EmployeeDocument[]>;
    findOne(employee_id: number): Promise<EmployeeDocument>;
    update(employee_id: number, dto: Partial<EmployeeDocument>): Promise<EmployeeDocument>;
    remove(employee_id: number): Promise<void>;
}
