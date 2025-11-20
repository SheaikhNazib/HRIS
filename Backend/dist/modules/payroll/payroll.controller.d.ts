import { PayrollService } from './payroll.service';
export declare class PayrollController {
    private readonly svc;
    constructor(svc: PayrollService);
    create(dto: any): Promise<import("../../entities/payroll-monthly.entity").PayrollMonthly[]>;
    findAll(): Promise<import("../../entities/payroll-monthly.entity").PayrollMonthly[]>;
    findOne(id: string): Promise<import("../../entities/payroll-monthly.entity").PayrollMonthly>;
    update(id: string, dto: any): Promise<import("../../entities/payroll-monthly.entity").PayrollMonthly>;
    remove(id: string): Promise<void>;
}
