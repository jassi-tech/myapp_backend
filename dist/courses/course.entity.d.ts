import { Lesson } from './lesson.entity';
export declare class Course {
    id: string;
    title: string;
    instructor: string;
    instructorAvatar: string;
    description: string;
    thumbnail: string;
    category: string;
    level: string;
    duration: string;
    price: number;
    originalPrice: number;
    currency: string;
    rating: number;
    reviewsCount: number;
    studentsCount: number;
    isTopAuthor: boolean;
    lessons: Lesson[];
    tags: string[];
    createdAt: Date;
    updatedAt: Date;
}
