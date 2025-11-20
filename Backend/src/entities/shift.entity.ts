import { Entity, PrimaryColumn, Column } from 'typeorm';

@Entity({ name: 'shifts' })
export class Shift {
  @PrimaryColumn({ length: 80 })
  name: string;

  @Column({ nullable: true })
  start_time?: string;

  @Column({ nullable: true })
  end_time?: string;

  @Column({ nullable: true })
  break_minutes?: number;
}
