import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity()
export class ExamResult {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  subject: string;

  @Column('int')
  marks: number;

  @Column('int', { default: 100 })
  total: number;

  @Column()
  grade: string;

  @Column({ nullable: true })
  examTitle: string; // e.g. "Final Examination 2025"
}
