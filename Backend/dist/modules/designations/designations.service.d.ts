import { Repository } from 'typeorm';
import { Designation } from '../../entities/designation.entity';
export declare class DesignationsService {
    private repo;
    constructor(repo: Repository<Designation>);
    create(dto: Partial<Designation>): Promise<Designation[]>;
    findAll(): Promise<Designation[]>;
    findOne(name: string): Promise<Designation>;
    update(name: string, dto: Partial<Designation>): Promise<Designation>;
    remove(name: string): Promise<void>;
}
