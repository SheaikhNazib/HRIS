import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AttendanceService } from './attendance.service';
import { AttendanceController } from './attendance.controller';
import { DailyAttendance } from '../../entities/daily-attendance.entity';
import { AttendanceLog } from '../../entities/attendance-log.entity';

@Module({
  imports: [TypeOrmModule.forFeature([DailyAttendance, AttendanceLog])],
  controllers: [AttendanceController],
  providers: [AttendanceService],
  exports: [AttendanceService],
})
export class AttendanceModule {}