import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { Employee } from './employee.entity';
import { Department } from './department.entity';
import { Designation } from './designation.entity';

@Entity({ name: 'employee_positions' })
export class EmployeePosition {
  @PrimaryGeneratedColumn({ name: 'id' })
  id: number;

  @ManyToOne(() => Employee, (e) => e.positions, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'employee_id' })
  employee: Employee;

  @ManyToOne(() => Department, (d) => d.positions, { nullable: true })
  @JoinColumn({ name: 'department_id' })
  department?: Department;

  @ManyToOne(() => Designation, { nullable: true })
  @JoinColumn({ name: 'designation_id' })
  designation?: Designation;

  @Column({ nullable: true })
  employment_type?: string;

  @Column({ nullable: true })
  job_grade?: string;

  @Column({ nullable: true })
  reports_to?: number;

  @Column({ nullable: true })
  effective_from?: string;

  @Column({ nullable: true })
  effective_to?: string;
}
