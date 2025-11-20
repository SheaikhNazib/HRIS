import { LeaveTypesService } from './leave-types.service';
export declare class LeaveTypesController {
    private readonly svc;
    constructor(svc: LeaveTypesService);
    create(dto: any): Promise<import("../../entities/leave-type.entity").LeaveType[]>;
    findAll(): Promise<import("../../entities/leave-type.entity").LeaveType[]>;
    findOne(name: string): Promise<import("../../entities/leave-type.entity").LeaveType>;
    update(name: string, dto: any): Promise<import("../../entities/leave-type.entity").LeaveType>;
    remove(name: string): Promise<void>;
}
