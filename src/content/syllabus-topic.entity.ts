import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity('syllabus_topics')
export class SyllabusTopic {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  subject: string;

  @Column('simple-json')
  topics: { title: string; completed: boolean }[];

  @Column({ type: 'float', default: 0 })
  progress: number;

  @Column()
  color: string;

  @Column()
  iconColor: string;

  @Column()
  icon: string;
}
