import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity('attendance')
export class Attendance {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ default: 0 })
  present: number;

  @Column({ default: 0 })
  absent: number;

  @Column({ default: 0 })
  leave: number;

  @Column({ default: 0 })
  holiday: number;

  @Column({ default: 0 })
  totalDays: number;

  @Column({ type: 'float', default: 0 })
  percentage: number;

  @Column({ default: 'current_student' }) // Placeholder for student ID if multi-user
  studentId: string;
}
