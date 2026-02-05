import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn } from 'typeorm';

@Entity('leave_requests')
export class LeaveRequest {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  type: string;

  @Column()
  fromDate: string;

  @Column()
  toDate: string;

  @Column({ type: 'text' })
  reason: string;

  @Column({ default: 'Pending' })
  status: string;

  @CreateDateColumn()
  appliedOn: Date;
}
