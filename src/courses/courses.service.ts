import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, Like } from 'typeorm';
import { Course } from './course.entity';
import { Lesson } from './lesson.entity';
import { Enrollment } from './enrollment.entity';
import { LessonProgress } from './lesson-progress.entity';
import { User } from '../users/user.entity';

@Injectable()
export class CoursesService {
  constructor(
    @InjectRepository(Course)
    private courseRepository: Repository<Course>,
    @InjectRepository(Lesson)
    private lessonRepository: Repository<Lesson>,
    @InjectRepository(Enrollment)
    private enrollmentRepository: Repository<Enrollment>,
    @InjectRepository(LessonProgress)
    private lessonProgressRepository: Repository<LessonProgress>,
  ) {}

  async findAll(query: { category?: string; search?: string }): Promise<Course[]> {
    const where: any = {};
    if (query.category) {
      where.category = query.category;
    }
    if (query.search) {
      where.title = Like(`%${query.search}%`);
    }
    return this.courseRepository.find({ 
      where, 
      order: { createdAt: 'DESC' },
      relations: ['lessons']
    });
  }

  async findOne(id: string): Promise<Course> {
    const course = await this.courseRepository.findOne({
      where: { id },
      relations: ['lessons'],
    });
    if (!course) {
      throw new NotFoundException('Course not found');
    }
    return course;
  }

  async getLessons(courseId: string): Promise<Lesson[]> {
    return this.lessonRepository.find({
      where: { course: { id: courseId } },
      order: { order: 'ASC' },
    });
  }

  // Admin/Seed methods
  async create(courseData: Partial<Course>): Promise<Course> {
    const course = this.courseRepository.create(courseData);
    return this.courseRepository.save(course);
  }

  async addLesson(courseId: string, lessonData: Partial<Lesson>): Promise<Lesson> {
    const course = await this.findOne(courseId);
    const lesson = this.lessonRepository.create({ ...lessonData, course });
    return this.lessonRepository.save(lesson);
  }

  // Enrollment & Progress logic
  async enroll(userId: string, courseId: string): Promise<Enrollment> {
    const existing = await this.enrollmentRepository.findOne({
      where: { user: { id: userId }, course: { id: courseId } },
    });
    if (existing) return existing;

    const enrollment = this.enrollmentRepository.create({
      user: { id: userId } as User,
      course: { id: courseId } as Course,
    });
    return this.enrollmentRepository.save(enrollment);
  }

  async getEnrolledCourses(userId: string): Promise<Course[]> {
    const enrollments = await this.enrollmentRepository.find({
      where: { user: { id: userId } },
      relations: ['course', 'course.lessons'],
    });

    const courses = enrollments.map((e) => e.course);
    
    // Add progress calculation to each course
    for (const course of courses) {
      const progress = await this.calculateProgress(userId, course.id);
      (course as any).userProgress = progress;
    }

    return courses;
  }

  async updateLessonProgress(
    userId: string,
    lessonId: string,
    isCompleted: boolean,
  ): Promise<LessonProgress> {
    let progress = await this.lessonProgressRepository.findOne({
      where: { user: { id: userId }, lesson: { id: lessonId } },
    });

    if (progress) {
      progress.isCompleted = isCompleted;
    } else {
      progress = this.lessonProgressRepository.create({
        user: { id: userId } as User,
        lesson: { id: lessonId } as Lesson,
        isCompleted,
      });
    }

    return this.lessonProgressRepository.save(progress);
  }

  async getLessonProgress(userId: string, courseId: string): Promise<LessonProgress[]> {
    return this.lessonProgressRepository.createQueryBuilder('progress')
      .leftJoinAndSelect('progress.lesson', 'lesson')
      .where('progress.userId = :userId', { userId })
      .andWhere('lesson.courseId = :courseId', { courseId })
      .getMany();
  }

  private async calculateProgress(userId: string, courseId: string): Promise<number> {
    const lessons = await this.lessonRepository.find({
      where: { course: { id: courseId } },
    });

    if (lessons.length === 0) return 0;

    const completedCount = await this.lessonProgressRepository.count({
      where: {
        user: { id: userId },
        lesson: { course: { id: courseId } },
        isCompleted: true,
      },
    });

    return Math.round((completedCount / lessons.length) * 100);
  }
}
