import { Controller, Get, Post, Body, Param, Patch, Delete } from '@nestjs/common';
import { EmployeeDocumentsService } from './employee-documents.service';

@Controller('employee-documents')
export class EmployeeDocumentsController {
  constructor(private readonly svc: EmployeeDocumentsService) {}

  @Post()
  create(@Body() dto: any) {
    return this.svc.create(dto);
  }

  @Get()
  findAll() {
    return this.svc.findAll();
  }

  @Get(':employee_id')
  findOne(@Param('employee_id') id: string) {
    return this.svc.findOne(+id);
  }

  @Patch(':employee_id')
  update(@Param('employee_id') id: string, @Body() dto: any) {
    return this.svc.update(+id, dto);
  }

  @Delete(':employee_id')
  remove(@Param('employee_id') id: string) {
    return this.svc.remove(+id);
  }
}
