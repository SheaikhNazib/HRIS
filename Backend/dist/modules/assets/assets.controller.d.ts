import { AssetsService } from './assets.service';
export declare class AssetsController {
    private readonly svc;
    constructor(svc: AssetsService);
    create(dto: any): Promise<import("../../entities/asset.entity").Asset[]>;
    findAll(): Promise<import("../../entities/asset.entity").Asset[]>;
    findOne(name: string): Promise<import("../../entities/asset.entity").Asset>;
    update(name: string, dto: any): Promise<import("../../entities/asset.entity").Asset>;
    remove(name: string): Promise<void>;
}
