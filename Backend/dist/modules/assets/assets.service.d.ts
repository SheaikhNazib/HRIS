import { Repository } from 'typeorm';
import { Asset } from '../../entities/asset.entity';
export declare class AssetsService {
    private repo;
    constructor(repo: Repository<Asset>);
    create(dto: Partial<Asset>): Promise<Asset[]>;
    findAll(): Promise<Asset[]>;
    findOne(name: string): Promise<Asset>;
    update(name: string, dto: Partial<Asset>): Promise<Asset>;
    remove(name: string): Promise<void>;
}
