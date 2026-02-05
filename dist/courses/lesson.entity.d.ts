import { Course } from './course.entity';
export declare class Lesson {
    id: string;
    title: string;
    description: string;
    duration: string;
    order: number;
    videoUrl: string;
    thumbnail: string;
    isFree: boolean;
    isPreview: boolean;
    course: Course;
    resources: {
        type: string;
        title: string;
        url: string;
    }[];
    createdAt: Date;
    updatedAt: Date;
}
