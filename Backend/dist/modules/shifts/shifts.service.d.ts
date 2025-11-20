import { Repository } from 'typeorm';
import { Shift } from '../../entities/shift.entity';
import { CreateShiftDto } from './dto/create-shift.dto';
import { UpdateShiftDto } from './dto/update-shift.dto';
export declare class ShiftsService {
    private readonly repo;
    constructor(repo: Repository<Shift>);
    create(dto: CreateShiftDto): Promise<Shift[]>;
    findAll(): Promise<Shift[]>;
    findOne(name: string): Promise<Shift>;
    update(name: string, dto: UpdateShiftDto): Promise<Shift>;
    remove(name: string): Promise<void>;
}
