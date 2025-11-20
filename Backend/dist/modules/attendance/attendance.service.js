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
exports.AttendanceService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const daily_attendance_entity_1 = require("../../entities/daily-attendance.entity");
const attendance_log_entity_1 = require("../../entities/attendance-log.entity");
let AttendanceService = class AttendanceService {
    constructor(dailyAttendanceRepository, attendanceLogRepository) {
        this.dailyAttendanceRepository = dailyAttendanceRepository;
        this.attendanceLogRepository = attendanceLogRepository;
    }
    async findAllDailyAttendance() {
        return this.dailyAttendanceRepository.find({
            relations: ['employee']
        });
    }
    async findAttendanceByEmployee(employeeId) {
        return this.dailyAttendanceRepository.find({
            where: { employee: { employee_id: employeeId } },
            relations: ['employee']
        });
    }
    async findOneDaily(id) {
        return this.dailyAttendanceRepository.findOne({ where: { id }, relations: ['employee'] });
    }
    async createDaily(dto) {
        const ent = this.dailyAttendanceRepository.create(dto);
        return (await this.dailyAttendanceRepository.save(ent));
    }
    async updateDaily(id, dto) {
        await this.dailyAttendanceRepository.update(id, dto);
        return this.findOneDaily(id);
    }
    async removeDaily(id) {
        await this.dailyAttendanceRepository.delete(id);
    }
    async findAllLogs() {
        return this.attendanceLogRepository.find({
            relations: ['employee']
        });
    }
    async createLog(logData) {
        const log = this.attendanceLogRepository.create(logData);
        return this.attendanceLogRepository.save(log);
    }
};
exports.AttendanceService = AttendanceService;
exports.AttendanceService = AttendanceService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(daily_attendance_entity_1.DailyAttendance)),
    __param(1, (0, typeorm_1.InjectRepository)(attendance_log_entity_1.AttendanceLog)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository])
], AttendanceService);
