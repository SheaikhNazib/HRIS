import { EmployeeDocumentsService } from './employee-documents.service';
export declare class EmployeeDocumentsController {
    private readonly svc;
    constructor(svc: EmployeeDocumentsService);
    create(dto: any): Promise<import("../../entities/employee-document.entity").EmployeeDocument[]>;
    findAll(): Promise<import("../../entities/employee-document.entity").EmployeeDocument[]>;
    findOne(id: string): Promise<import("../../entities/employee-document.entity").EmployeeDocument>;
    update(id: string, dto: any): Promise<import("../../entities/employee-document.entity").EmployeeDocument>;
    remove(id: string): Promise<void>;
}
