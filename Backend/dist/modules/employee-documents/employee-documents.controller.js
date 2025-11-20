"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.EmployeeDocumentsController = void 0;
const common_1 = require("@nestjs/common");
const employee_documents_service_1 = require("./employee-documents.service");
let EmployeeDocumentsController = class EmployeeDocumentsController {
    constructor(svc) {
        this.svc = svc;
    }
    create(dto) {
        return this.svc.create(dto);
    }
    findAll() {
        return this.svc.findAll();
    }
    findOne(id) {
        return this.svc.findOne(+id);
    }
    update(id, dto) {
        return this.svc.update(+id, dto);
    }
    remove(id) {
        return this.svc.remove(+id);
    }
};
exports.EmployeeDocumentsController = EmployeeDocumentsController;
__decorate([
    (0, common_1.Post)(),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], EmployeeDocumentsController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], EmployeeDocumentsController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)(':employee_id'),
    __param(0, (0, common_1.Param)('employee_id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], EmployeeDocumentsController.prototype, "findOne", null);
__decorate([
    (0, common_1.Patch)(':employee_id'),
    __param(0, (0, common_1.Param)('employee_id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", void 0)
], EmployeeDocumentsController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(':employee_id'),
    __param(0, (0, common_1.Param)('employee_id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], EmployeeDocumentsController.prototype, "remove", null);
exports.EmployeeDocumentsController = EmployeeDocumentsController = __decorate([
    (0, common_1.Controller)('employee-documents'),
    __metadata("design:paramtypes", [employee_documents_service_1.EmployeeDocumentsService])
], EmployeeDocumentsController);
