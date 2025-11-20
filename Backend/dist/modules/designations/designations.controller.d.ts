import { DesignationsService } from './designations.service';
export declare class DesignationsController {
    private readonly svc;
    constructor(svc: DesignationsService);
    create(dto: any): Promise<import("../../entities/designation.entity").Designation[]>;
    findAll(): Promise<import("../../entities/designation.entity").Designation[]>;
    findOne(name: string): Promise<import("../../entities/designation.entity").Designation>;
    update(name: string, dto: any): Promise<import("../../entities/designation.entity").Designation>;
    remove(name: string): Promise<void>;
}
