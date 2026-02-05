import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity()
export class Fee {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  month: string;

  @Column()
  amount: string; // e.g., "₹5,000"

  @Column()
  status: string; // 'paid', 'pending', 'overdue'

  @Column({ nullable: true })
  date: string; // payment date

  @Column({ nullable: true })
  dueDate: string;

  @Column({ type: 'json', nullable: true })
  breakdown: { label: string; amount: string }[];
}
