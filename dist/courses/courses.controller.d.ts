import { CoursesService } from './courses.service';
export declare class CoursesController {
    private readonly coursesService;
    constructor(coursesService: CoursesService);
    findAll(category?: string, search?: string): Promise<import("./course.entity").Course[]>;
    getEnrolledCourses(req: any): Promise<import("./course.entity").Course[]>;
    findOne(id: string): Promise<import("./course.entity").Course>;
    getLessons(id: string): Promise<import("./lesson.entity").Lesson[]>;
    enroll(id: string, req: any): Promise<import("./enrollment.entity").Enrollment>;
    updateProgress(lessonId: string, req: any, isCompleted: boolean): Promise<import("./lesson-progress.entity").LessonProgress>;
    getProgress(id: string, req: any): Promise<import("./lesson-progress.entity").LessonProgress[]>;
}
