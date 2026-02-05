import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity('study_notes')
export class StudyNote {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  title: string;

  @Column()
  subject: string;

  @Column()
  date: string;

  @Column()
  size: string;

  @Column()
  format: string; // 'PDF', 'DOC', 'PPT'

  @Column()
  url: string;
}
