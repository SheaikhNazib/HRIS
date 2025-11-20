import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { Employee } from './employee.entity';
import { LeaveType } from './leave-type.entity';

@Entity({ name: 'leave_requests' })
export class LeaveRequest {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => Employee, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'employee_id' })
  employee: Employee;

  @ManyToOne(() => LeaveType, { nullable: true })
  @JoinColumn({ name: 'leave_type_id' })
  leave_type?: LeaveType;

  @Column({ nullable: true })
  start_date?: string;

  @Column({ nullable: true })
  end_date?: string;

  @Column({ nullable: true })
  reason?: string;

  @Column({ nullable: true })
  status?: string;

  @Column({ nullable: true })
  approved_by?: number;

  @Column({ nullable: true })
  created_at?: string;
}
