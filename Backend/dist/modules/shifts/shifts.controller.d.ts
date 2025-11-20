import { ShiftsService } from './shifts.service';
import { CreateShiftDto } from './dto/create-shift.dto';
import { UpdateShiftDto } from './dto/update-shift.dto';
export declare class ShiftsController {
    private readonly service;
    constructor(service: ShiftsService);
    create(dto: CreateShiftDto): Promise<import("../../entities/shift.entity").Shift[]>;
    findAll(): Promise<import("../../entities/shift.entity").Shift[]>;
    findOne(name: string): Promise<import("../../entities/shift.entity").Shift>;
    update(name: string, dto: UpdateShiftDto): Promise<import("../../entities/shift.entity").Shift>;
    remove(name: string): Promise<void>;
}
