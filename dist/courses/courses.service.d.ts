import { Repository } from 'typeorm';
import { Course } from './course.entity';
import { Lesson } from './lesson.entity';
import { Enrollment } from './enrollment.entity';
import { LessonProgress } from './lesson-progress.entity';
export declare class CoursesService {
    private courseRepository;
    private lessonRepository;
    private enrollmentRepository;
    private lessonProgressRepository;
    constructor(courseRepository: Repository<Course>, lessonRepository: Repository<Lesson>, enrollmentRepository: Repository<Enrollment>, lessonProgressRepository: Repository<LessonProgress>);
    findAll(query: {
        category?: string;
        search?: string;
    }): Promise<Course[]>;
    findOne(id: string): Promise<Course>;
    getLessons(courseId: string): Promise<Lesson[]>;
    create(courseData: Partial<Course>): Promise<Course>;
    addLesson(courseId: string, lessonData: Partial<Lesson>): Promise<Lesson>;
    enroll(userId: string, courseId: string): Promise<Enrollment>;
    getEnrolledCourses(userId: string): Promise<Course[]>;
    updateLessonProgress(userId: string, lessonId: string, isCompleted: boolean): Promise<LessonProgress>;
    getLessonProgress(userId: string, courseId: string): Promise<LessonProgress[]>;
    private calculateProgress;
}
