import { AttendanceService } from './attendance.service';
export declare class AttendanceController {
    private readonly attendanceService;
    constructor(attendanceService: AttendanceService);
    findAllDailyAttendance(): Promise<import("../../entities/daily-attendance.entity").DailyAttendance[]>;
    findAttendanceByEmployee(id: string): Promise<import("../../entities/daily-attendance.entity").DailyAttendance[]>;
    findOneDaily(id: string): Promise<import("../../entities/daily-attendance.entity").DailyAttendance>;
    createDaily(dto: any): Promise<import("../../entities/daily-attendance.entity").DailyAttendance>;
    updateDaily(id: string, dto: any): Promise<import("../../entities/daily-attendance.entity").DailyAttendance>;
    removeDaily(id: string): Promise<void>;
    findAllLogs(): Promise<import("../../entities/attendance-log.entity").AttendanceLog[]>;
    createLog(logData: any): Promise<import("../../entities/attendance-log.entity").AttendanceLog>;
}
