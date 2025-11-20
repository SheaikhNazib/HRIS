import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { Employee } from './employee.entity';
import { Asset } from './asset.entity';

@Entity({ name: 'employee_assignments' })
export class EmployeeAssignment {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => Employee, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'employee_id' })
  employee: Employee;

  @ManyToOne(() => Asset, { nullable: true })
  @JoinColumn({ name: 'asset_id' })
  asset?: Asset;

  @Column({ nullable: true })
  assigned_date?: string;

  @Column({ nullable: true })
  returned_date?: string;

  @Column({ nullable: true })
  condition_on_return?: string;
}
