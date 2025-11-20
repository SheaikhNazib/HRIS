import { Controller, Get, Post, Body, Param, Patch, Delete } from '@nestjs/common';
import { ShiftsService } from './shifts.service';
import { CreateShiftDto } from './dto/create-shift.dto';
import { UpdateShiftDto } from './dto/update-shift.dto';

@Controller('shifts')
export class ShiftsController {
  constructor(private readonly service: ShiftsService) {}

  @Post()
  create(@Body() dto: CreateShiftDto) {
    return this.service.create(dto);
  }

  @Get()
  findAll() {
    return this.service.findAll();
  }

  @Get(':name')
  findOne(@Param('name') name: string) {
    return this.service.findOne(name);
  }

  @Patch(':name')
  update(@Param('name') name: string, @Body() dto: UpdateShiftDto) {
    return this.service.update(name, dto);
  }

  @Delete(':name')
  remove(@Param('name') name: string) {
    return this.service.remove(name);
  }
}
