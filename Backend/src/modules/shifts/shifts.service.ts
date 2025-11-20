import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Shift } from '../../entities/shift.entity';
import { CreateShiftDto } from './dto/create-shift.dto';
import { UpdateShiftDto } from './dto/update-shift.dto';

@Injectable()
export class ShiftsService {
  constructor(
    @InjectRepository(Shift)
    private readonly repo: Repository<Shift>,
  ) {}

  create(dto: CreateShiftDto) {
    const ent = this.repo.create(dto as any);
    return this.repo.save(ent);
  }

  findAll() {
    return this.repo.find();
  }

  findOne(name: string) {
    return this.repo.findOne({ where: { name } });
  }

  async update(name: string, dto: UpdateShiftDto) {
    await this.repo.update({ name }, dto as any);
    return this.findOne(name);
  }

  async remove(name: string) {
    await this.repo.delete({ name });
  }
}
