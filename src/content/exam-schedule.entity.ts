import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity('exam_schedules')
export class ExamSchedule {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  title: string;

  @Column()
  date: string;

  @Column()
  time: string;

  @Column()
  subject: string;

  @Column()
  room: string;

  @Column({ default: 'Upcoming' })
  status: string;
}
