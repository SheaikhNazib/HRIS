import { LeaveRequestsService } from './leave-requests.service';
export declare class LeaveRequestsController {
    private readonly svc;
    constructor(svc: LeaveRequestsService);
    create(dto: any): Promise<import("../../entities/leave-request.entity").LeaveRequest[]>;
    findAll(): Promise<import("../../entities/leave-request.entity").LeaveRequest[]>;
    findOne(id: string): Promise<import("../../entities/leave-request.entity").LeaveRequest>;
    update(id: string, dto: any): Promise<import("../../entities/leave-request.entity").LeaveRequest>;
    remove(id: string): Promise<void>;
}
