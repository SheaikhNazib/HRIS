import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { DailyAttendance } from '../../entities/daily-attendance.entity';
import { AttendanceLog } from '../../entities/attendance-log.entity';

@Injectable()
export class AttendanceService {
  constructor(
    @InjectRepository(DailyAttendance)
    private dailyAttendanceRepository: Repository<DailyAttendance>,
    @InjectRepository(AttendanceLog)
    private attendanceLogRepository: Repository<AttendanceLog>,
  ) {}

  async findAllDailyAttendance(): Promise<DailyAttendance[]> {
    return this.dailyAttendanceRepository.find({
      relations: ['employee']
    });
  }

  async findAttendanceByEmployee(employeeId: number): Promise<DailyAttendance[]> {
    return this.dailyAttendanceRepository.find({
      where: { employee: { employee_id: employeeId } },
      relations: ['employee']
    });
  }

  async findOneDaily(id: number): Promise<DailyAttendance> {
    return this.dailyAttendanceRepository.findOne({ where: { id }, relations: ['employee'] });
  }

  async createDaily(dto: Partial<DailyAttendance>): Promise<DailyAttendance> {
    const ent = this.dailyAttendanceRepository.create(dto as Partial<DailyAttendance>) as DailyAttendance;
    return (await this.dailyAttendanceRepository.save(ent)) as DailyAttendance;
  }

  async updateDaily(id: number, dto: Partial<DailyAttendance>): Promise<DailyAttendance> {
    await this.dailyAttendanceRepository.update(id, dto as any);
    return this.findOneDaily(id);
  }

  async removeDaily(id: number): Promise<void> {
    await this.dailyAttendanceRepository.delete(id);
  }

  async findAllLogs(): Promise<AttendanceLog[]> {
    return this.attendanceLogRepository.find({
      relations: ['employee']
    });
  }

  async createLog(logData: Partial<AttendanceLog>): Promise<AttendanceLog> {
    const log = this.attendanceLogRepository.create(logData);
    return this.attendanceLogRepository.save(log);
  }
}