import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { LeaveRequest } from '../../entities/leave-request.entity';

@Injectable()
export class LeaveRequestsService {
  constructor(
    @InjectRepository(LeaveRequest)
    private repo: Repository<LeaveRequest>,
  ) {}

  create(dto: Partial<LeaveRequest>) {
    const ent = this.repo.create(dto as any);
    return this.repo.save(ent);
  }

  findAll() {
    return this.repo.find({ relations: ['employee', 'leave_type'] });
  }

  findOne(id: number) {
    return this.repo.findOne({ where: { id }, relations: ['employee', 'leave_type'] });
  }

  async update(id: number, dto: Partial<LeaveRequest>) {
    await this.repo.update(id, dto as any);
    return this.findOne(id);
  }

  async remove(id: number) {
    await this.repo.delete(id);
  }
}
