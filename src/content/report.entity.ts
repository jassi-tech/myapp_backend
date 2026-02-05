import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity('reports')
export class ReportItem {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  name: string;

  @Column({ default: 'Pending' })
  status: string;

  @Column()
  date: string;
}
