import { Entity, PrimaryColumn, Column } from 'typeorm';

@Entity({ name: 'assets' })
export class Asset {
  @PrimaryColumn({ length: 180 })
  name: string;

  @Column({ nullable: true })
  category?: string;

  @Column({ nullable: true })
  serial_number?: string;

  @Column({ nullable: true })
  purchase_date?: string;

  @Column({ nullable: true })
  warranty_expiry?: string;
}
