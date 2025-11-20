import { Repository } from 'typeorm';
import { PayrollMonthly } from '../../entities/payroll-monthly.entity';
export declare class PayrollService {
    private repo;
    constructor(repo: Repository<PayrollMonthly>);
    create(dto: Partial<PayrollMonthly>): Promise<PayrollMonthly[]>;
    findAll(): Promise<PayrollMonthly[]>;
    findOne(employee_id: number): Promise<PayrollMonthly>;
    update(employee_id: number, dto: Partial<PayrollMonthly>): Promise<PayrollMonthly>;
    remove(employee_id: number): Promise<void>;
}
