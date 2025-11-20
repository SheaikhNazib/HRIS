import { Controller, Get, Post, Body, Param, Patch, Delete } from '@nestjs/common';
import { AttendanceService } from './attendance.service';

@Controller('attendance')
export class AttendanceController {
  constructor(private readonly attendanceService: AttendanceService) {}

  @Get('daily')
  findAllDailyAttendance() {
    return this.attendanceService.findAllDailyAttendance();
  }

  @Get('employee/:id')
  findAttendanceByEmployee(@Param('id') id: string) {
    return this.attendanceService.findAttendanceByEmployee(+id);
  }

  @Get('daily/:id')
  findOneDaily(@Param('id') id: string) {
    return this.attendanceService.findOneDaily(+id);
  }

  @Post('daily')
  createDaily(@Body() dto: any) {
    return this.attendanceService.createDaily(dto);
  }

  @Patch('daily/:id')
  updateDaily(@Param('id') id: string, @Body() dto: any) {
    return this.attendanceService.updateDaily(+id, dto);
  }

  @Delete('daily/:id')
  removeDaily(@Param('id') id: string) {
    return this.attendanceService.removeDaily(+id);
  }

  @Get('logs')
  findAllLogs() {
    return this.attendanceService.findAllLogs();
  }

  @Post('log')
  createLog(@Body() logData: any) {
    return this.attendanceService.createLog(logData);
  }
}