import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { LeaveType } from '../../entities/leave-type.entity';

@Injectable()
export class LeaveTypesService {
  constructor(
    @InjectRepository(LeaveType)
    private repo: Repository<LeaveType>,
  ) {}

  create(dto: Partial<LeaveType>) {
    const ent = this.repo.create(dto as any);
    return this.repo.save(ent);
  }

  findAll() {
    return this.repo.find();
  }

  findOne(name: string) {
    return this.repo.findOne({ where: { name } });
  }

  async update(name: string, dto: Partial<LeaveType>) {
    await this.repo.update({ name }, dto as any);
    return this.findOne(name);
  }

  async remove(name: string) {
    await this.repo.delete({ name });
  }
}
