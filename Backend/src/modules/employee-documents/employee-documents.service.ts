import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { EmployeeDocument } from '../../entities/employee-document.entity';

@Injectable()
export class EmployeeDocumentsService {
  constructor(
    @InjectRepository(EmployeeDocument)
    private repo: Repository<EmployeeDocument>,
  ) {}

  create(dto: Partial<EmployeeDocument>) {
    const ent = this.repo.create(dto as any);
    return this.repo.save(ent);
  }

  findAll() {
    return this.repo.find({ relations: ['employee'] });
  }

  findOne(employee_id: number) {
    return this.repo.findOne({ where: { employee_id }, relations: ['employee'] });
  }

  async update(employee_id: number, dto: Partial<EmployeeDocument>) {
    await this.repo.update({ employee_id }, dto as any);
    return this.findOne(employee_id);
  }

  async remove(employee_id: number) {
    await this.repo.delete({ employee_id });
  }
}
