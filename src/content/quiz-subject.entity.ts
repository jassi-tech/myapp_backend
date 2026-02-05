import { Entity, Column, PrimaryGeneratedColumn, OneToMany } from 'typeorm';
import { QuizQuestion } from './quiz-question.entity';

@Entity('quiz_subjects')
export class QuizSubject {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  label: string;

  @Column()
  icon: string;

  @Column()
  color: string;

  @Column()
  iconColor: string;

  @OneToMany(() => QuizQuestion, (question) => question.subject)
  questions: QuizQuestion[];
}
