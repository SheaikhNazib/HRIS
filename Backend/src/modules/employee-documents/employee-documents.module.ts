import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { EmployeeDocument } from '../../entities/employee-document.entity';
import { EmployeeDocumentsService } from './employee-documents.service';
import { EmployeeDocumentsController } from './employee-documents.controller';

@Module({
  imports: [TypeOrmModule.forFeature([EmployeeDocument])],
  providers: [EmployeeDocumentsService],
  controllers: [EmployeeDocumentsController],
  exports: [EmployeeDocumentsService],
})
export class EmployeeDocumentsModule {}
