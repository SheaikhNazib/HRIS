import { Repository } from 'typeorm';
import { EmployeeAssignment } from '../../entities/employee-assignment.entity';
export declare class EmployeeAssignmentsService {
    private repo;
    constructor(repo: Repository<EmployeeAssignment>);
    create(dto: Partial<EmployeeAssignment>): Promise<EmployeeAssignment[]>;
    findAll(): Promise<EmployeeAssignment[]>;
    findOne(id: number): Promise<EmployeeAssignment>;
    update(id: number, dto: Partial<EmployeeAssignment>): Promise<EmployeeAssignment>;
    remove(id: number): Promise<void>;
}
