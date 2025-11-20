import { Entity, PrimaryColumn, Column } from 'typeorm';

@Entity({ name: 'designations' })
export class Designation {
  @PrimaryColumn({ length: 120 })
  name: string;

  @Column({ nullable: true })
  description?: string;
}
