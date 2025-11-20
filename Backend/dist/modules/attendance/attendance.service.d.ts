import { Repository } from 'typeorm';
import { DailyAttendance } from '../../entities/daily-attendance.entity';
import { AttendanceLog } from '../../entities/attendance-log.entity';
export declare class AttendanceService {
    private dailyAttendanceRepository;
    private attendanceLogRepository;
    constructor(dailyAttendanceRepository: Repository<DailyAttendance>, attendanceLogRepository: Repository<AttendanceLog>);
    findAllDailyAttendance(): Promise<DailyAttendance[]>;
    findAttendanceByEmployee(employeeId: number): Promise<DailyAttendance[]>;
    findOneDaily(id: number): Promise<DailyAttendance>;
    createDaily(dto: Partial<DailyAttendance>): Promise<DailyAttendance>;
    updateDaily(id: number, dto: Partial<DailyAttendance>): Promise<DailyAttendance>;
    removeDaily(id: number): Promise<void>;
    findAllLogs(): Promise<AttendanceLog[]>;
    createLog(logData: Partial<AttendanceLog>): Promise<AttendanceLog>;
}
