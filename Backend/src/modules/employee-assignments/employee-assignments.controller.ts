import { Controller, Get, Post, Body, Param, Patch, Delete } from '@nestjs/common';
import { EmployeeAssignmentsService } from './employee-assignments.service';

@Controller('employee-assignments')
export class EmployeeAssignmentsController {
  constructor(private readonly svc: EmployeeAssignmentsService) {}

  @Post()
  create(@Body() dto: any) {
    return this.svc.create(dto);
  }

  @Get()
  findAll() {
    return this.svc.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.svc.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() dto: any) {
    return this.svc.update(+id, dto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.svc.remove(+id);
  }
}
