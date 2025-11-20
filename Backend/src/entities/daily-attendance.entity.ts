import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { Employee } from './employee.entity';

@Entity({ name: 'daily_attendance' })
export class DailyAttendance {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => Employee, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'employee_id' })
  employee: Employee;

  @Column({ nullable: true })
  date?: string;

  @Column({ nullable: true })
  check_in?: string;

  @Column({ nullable: true })
  check_out?: string;

  @Column({ nullable: true })
  total_hours?: number;

  @Column({ nullable: true })
  late_minutes?: number;

  @Column({ nullable: true })
  overtime_minutes?: number;

  @Column({ nullable: true })
  status?: string;
}
