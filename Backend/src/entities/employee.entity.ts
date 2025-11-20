import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { EmployeePosition } from './employee-position.entity';

@Entity({ name: 'employees' })
export class Employee {
  @PrimaryGeneratedColumn({ name: 'employee_id' })
  employee_id: number;

  @Column({ nullable: true })
  user_id?: number;

  @Column({ nullable: true })
  employee_code?: string;

  @Column({ nullable: true })
  first_name?: string;

  @Column({ nullable: true })
  last_name?: string;

  @Column({ nullable: true })
  gender?: string;

  @Column({ nullable: true })
  dob?: string;

  @Column({ nullable: true })
  marital_status?: string;

  @Column({ nullable: true })
  phone?: string;

  @Column({ nullable: true })
  email?: string;

  @Column({ nullable: true })
  office_email?: string;

  @Column({ nullable: true })
  personal_email?: string;

  @Column({ nullable: true })
  national_id?: string;

  @Column({ nullable: true })
  passport_no?: string;

  @Column({ nullable: true })
  blood_group?: string;

  @Column({ nullable: true })
  joining_date?: string;

  @Column({ nullable: true })
  confirmation_date?: string;

  @Column({ type: 'timestamp', nullable: true })
  created_at?: string;

  @Column({ type: 'timestamp', nullable: true })
  updated_at?: string;

  @Column({ default: 'active' })
  status: string;

  @Column({ nullable: true })
  profile_image?: string;

  @OneToMany(() => EmployeePosition, (pos) => pos.employee)
  positions?: EmployeePosition[];
}
