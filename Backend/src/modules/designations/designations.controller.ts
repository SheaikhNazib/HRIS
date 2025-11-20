import { Controller, Get, Post, Body, Param, Patch, Delete } from '@nestjs/common';
import { DesignationsService } from './designations.service';

@Controller('designations')
export class DesignationsController {
  constructor(private readonly svc: DesignationsService) {}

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
