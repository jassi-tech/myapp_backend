import { QuizQuestion } from './quiz-question.entity';
export declare class QuizSubject {
    id: string;
    label: string;
    icon: string;
    color: string;
    iconColor: string;
    questions: QuizQuestion[];
}
