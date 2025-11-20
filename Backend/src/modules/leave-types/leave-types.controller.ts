import { Controller, Get, Post, Body, Param, Patch, Delete } from '@nestjs/common';
import { LeaveTypesService } from './leave-types.service';

@Controller('leave-types')
export class LeaveTypesController {
  constructor(private readonly svc: LeaveTypesService) {}

  @Post()
  create(@Body() dto: any) {
    return this.svc.create(dto);
  }

  @Get()
  findAll() {
    return this.svc.findAll();
  }

  @Get(':name')
  findOne(@Param('name') name: string) {
    return this.svc.findOne(name);
  }

  @Patch(':name')
  update(@Param('name') name: string, @Body() dto: any) {
    return this.svc.update(name, dto);
  }

  @Delete(':name')
  remove(@Param('name') name: string) {
    return this.svc.remove(name);
  }
}
