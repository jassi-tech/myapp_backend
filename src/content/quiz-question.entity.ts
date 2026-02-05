import { Entity, Column, PrimaryGeneratedColumn, ManyToOne } from 'typeorm';
import { QuizSubject } from './quiz-subject.entity';

@Entity('quiz_questions')
export class QuizQuestion {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  question: string;

  @Column('simple-array')
  options: string[];

  @Column()
  correct: number;

  @ManyToOne(() => QuizSubject, (subject) => subject.questions)
  subject: QuizSubject;
}
