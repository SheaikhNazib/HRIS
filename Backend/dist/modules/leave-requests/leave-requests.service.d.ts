import { Repository } from 'typeorm';
import { LeaveRequest } from '../../entities/leave-request.entity';
export declare class LeaveRequestsService {
    private repo;
    constructor(repo: Repository<LeaveRequest>);
    create(dto: Partial<LeaveRequest>): Promise<LeaveRequest[]>;
    findAll(): Promise<LeaveRequest[]>;
    findOne(id: number): Promise<LeaveRequest>;
    update(id: number, dto: Partial<LeaveRequest>): Promise<LeaveRequest>;
    remove(id: number): Promise<void>;
}
