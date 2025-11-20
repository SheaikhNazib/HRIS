import { Entity, PrimaryColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { Employee } from './employee.entity';

@Entity({ name: 'employee_documents' })
export class EmployeeDocument {
  @PrimaryColumn({ name: 'employee_id' })
  employee_id: number;

  @ManyToOne(() => Employee, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'employee_id' })
  employee: Employee;

  @Column({ nullable: true })
  document_type?: string;

  @Column({ nullable: true })
  file_path?: string;

  @Column({ nullable: true })
  expiry_date?: string;

  @Column({ nullable: true })
  uploaded_at?: string;
}
