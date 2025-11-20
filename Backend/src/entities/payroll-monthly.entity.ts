import { Entity, PrimaryColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { Employee } from './employee.entity';

@Entity({ name: 'payroll_monthly' })
export class PayrollMonthly {
  @PrimaryColumn({ name: 'employee_id' })
  employee_id: number;

  @ManyToOne(() => Employee, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'employee_id' })
  employee: Employee;

  @Column({ nullable: true })
  month?: number;

  @Column({ nullable: true })
  year?: number;

  @Column({ nullable: true })
  total_days?: number;

  @Column({ nullable: true })
  present_days?: number;

  @Column({ nullable: true })
  leave_days?: number;

  @Column({ nullable: true })
  overtime_hours?: number;

  @Column({ nullable: true })
  gross_salary?: number;

  @Column({ nullable: true })
  deductions?: number;
}
