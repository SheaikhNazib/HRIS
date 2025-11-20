import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Designation } from '../../entities/designation.entity';

@Injectable()
export class DesignationsService {
  constructor(
    @InjectRepository(Designation)
    private repo: Repository<Designation>,
  ) {}

  create(dto: Partial<Designation>) {
    const ent = this.repo.create(dto as any);
    return this.repo.save(ent);
  }

  findAll() {
    return this.repo.find();
  }

  findOne(name: string) {
    return this.repo.findOne({ where: { name } });
  }

  async update(name: string, dto: Partial<Designation>) {
    await this.repo.update({ name }, dto as any);
    return this.findOne(name);
  }

  async remove(name: string) {
    await this.repo.delete({ name });
  }
}
