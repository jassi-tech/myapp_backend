import { User } from '../users/user.entity';
import { Lesson } from './lesson.entity';
export declare class LessonProgress {
    id: string;
    user: User;
    lesson: Lesson;
    isCompleted: boolean;
    createdAt: Date;
    updatedAt: Date;
}
