import { QuizSubject } from './quiz-subject.entity';
export declare class QuizQuestion {
    id: string;
    question: string;
    options: string[];
    correct: number;
    subject: QuizSubject;
}
