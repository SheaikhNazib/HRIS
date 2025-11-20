import { Repository } from 'typeorm';
import { LeaveType } from '../../entities/leave-type.entity';
export declare class LeaveTypesService {
    private repo;
    constructor(repo: Repository<LeaveType>);
    create(dto: Partial<LeaveType>): Promise<LeaveType[]>;
    findAll(): Promise<LeaveType[]>;
    findOne(name: string): Promise<LeaveType>;
    update(name: string, dto: Partial<LeaveType>): Promise<LeaveType>;
    remove(name: string): Promise<void>;
}
