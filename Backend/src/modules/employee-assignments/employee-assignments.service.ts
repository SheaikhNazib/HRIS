import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { EmployeeAssignment } from '../../entities/employee-assignment.entity';

@Injectable()
export class EmployeeAssignmentsService {
  constructor(
    @InjectRepository(EmployeeAssignment)
    private repo: Repository<EmployeeAssignment>,
  ) {}

  create(dto: Partial<EmployeeAssignment>) {
    const ent = this.repo.create(dto as any);
    return this.repo.save(ent);
  }

  findAll() {
    return this.repo.find({ relations: ['employee', 'asset'] });
  }

  findOne(id: number) {
    return this.repo.findOne({ where: { id }, relations: ['employee', 'asset'] });
  }

  async update(id: number, dto: Partial<EmployeeAssignment>) {
    await this.repo.update(id, dto as any);
    return this.findOne(id);
  }

  async remove(id: number) {
    await this.repo.delete(id);
  }
}
