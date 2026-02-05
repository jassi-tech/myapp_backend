import { User } from '../users/user.entity';
import { Course } from './course.entity';
export declare class Enrollment {
    id: string;
    user: User;
    course: Course;
    enrolledAt: Date;
}
