import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Asset } from '../../entities/asset.entity';

@Injectable()
export class AssetsService {
  constructor(
    @InjectRepository(Asset)
    private repo: Repository<Asset>,
  ) {}

  create(dto: Partial<Asset>) {
    const ent = this.repo.create(dto as any);
    return this.repo.save(ent);
  }

  findAll() {
    return this.repo.find();
  }

  findOne(name: string) {
    return this.repo.findOne({ where: { name } });
  }

  async update(name: string, dto: Partial<Asset>) {
    await this.repo.update({ name }, dto as any);
    return this.findOne(name);
  }

  async remove(name: string) {
    await this.repo.delete({ name });
  }
}
