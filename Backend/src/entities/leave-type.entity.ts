import { Entity, PrimaryColumn, Column } from 'typeorm';

@Entity({ name: 'leave_types' })
export class LeaveType {
  @PrimaryColumn({ length: 120 })
  name: string;

  @Column({ nullable: true })
  yearly_quota?: number;

  @Column({ nullable: true })
  allow_carry_to?: number;
}
