import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity('timetable')
export class TimetableEntry {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  day: string; // e.g., 'Mon', 'Tue'

  @Column()
  time: string; // e.g., '08:00 - 08:45 AM'

  @Column()
  subject: string;

  @Column({ nullable: true })
  teacher: string;

  @Column({ nullable: true })
  room: string;

  @Column({ nullable: true })
  icon: string;

  @Column({ nullable: true })
  color: string;
}
