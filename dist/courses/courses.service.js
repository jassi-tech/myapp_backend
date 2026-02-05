"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CoursesService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const course_entity_1 = require("./course.entity");
const lesson_entity_1 = require("./lesson.entity");
const enrollment_entity_1 = require("./enrollment.entity");
const lesson_progress_entity_1 = require("./lesson-progress.entity");
let CoursesService = class CoursesService {
    constructor(courseRepository, lessonRepository, enrollmentRepository, lessonProgressRepository) {
        this.courseRepository = courseRepository;
        this.lessonRepository = lessonRepository;
        this.enrollmentRepository = enrollmentRepository;
        this.lessonProgressRepository = lessonProgressRepository;
    }
    async findAll(query) {
        const where = {};
        if (query.category) {
            where.category = query.category;
        }
        if (query.search) {
            where.title = (0, typeorm_2.Like)(`%${query.search}%`);
        }
        return this.courseRepository.find({
            where,
            order: { createdAt: 'DESC' },
            relations: ['lessons']
        });
    }
    async findOne(id) {
        const course = await this.courseRepository.findOne({
            where: { id },
            relations: ['lessons'],
        });
        if (!course) {
            throw new common_1.NotFoundException('Course not found');
        }
        return course;
    }
    async getLessons(courseId) {
        return this.lessonRepository.find({
            where: { course: { id: courseId } },
            order: { order: 'ASC' },
        });
    }
    async create(courseData) {
        const course = this.courseRepository.create(courseData);
        return this.courseRepository.save(course);
    }
    async addLesson(courseId, lessonData) {
        const course = await this.findOne(courseId);
        const lesson = this.lessonRepository.create({ ...lessonData, course });
        return this.lessonRepository.save(lesson);
    }
    async enroll(userId, courseId) {
        const existing = await this.enrollmentRepository.findOne({
            where: { user: { id: userId }, course: { id: courseId } },
        });
        if (existing)
            return existing;
        const enrollment = this.enrollmentRepository.create({
            user: { id: userId },
            course: { id: courseId },
        });
        return this.enrollmentRepository.save(enrollment);
    }
    async getEnrolledCourses(userId) {
        const enrollments = await this.enrollmentRepository.find({
            where: { user: { id: userId } },
            relations: ['course', 'course.lessons'],
        });
        const courses = enrollments.map((e) => e.course);
        for (const course of courses) {
            const progress = await this.calculateProgress(userId, course.id);
            course.userProgress = progress;
        }
        return courses;
    }
    async updateLessonProgress(userId, lessonId, isCompleted) {
        let progress = await this.lessonProgressRepository.findOne({
            where: { user: { id: userId }, lesson: { id: lessonId } },
        });
        if (progress) {
            progress.isCompleted = isCompleted;
        }
        else {
            progress = this.lessonProgressRepository.create({
                user: { id: userId },
                lesson: { id: lessonId },
                isCompleted,
            });
        }
        return this.lessonProgressRepository.save(progress);
    }
    async getLessonProgress(userId, courseId) {
        return this.lessonProgressRepository.createQueryBuilder('progress')
            .leftJoinAndSelect('progress.lesson', 'lesson')
            .where('progress.userId = :userId', { userId })
            .andWhere('lesson.courseId = :courseId', { courseId })
            .getMany();
    }
    async calculateProgress(userId, courseId) {
        const lessons = await this.lessonRepository.find({
            where: { course: { id: courseId } },
        });
        if (lessons.length === 0)
            return 0;
        const completedCount = await this.lessonProgressRepository.count({
            where: {
                user: { id: userId },
                lesson: { course: { id: courseId } },
                isCompleted: true,
            },
        });
        return Math.round((completedCount / lessons.length) * 100);
    }
};
exports.CoursesService = CoursesService;
exports.CoursesService = CoursesService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(course_entity_1.Course)),
    __param(1, (0, typeorm_1.InjectRepository)(lesson_entity_1.Lesson)),
    __param(2, (0, typeorm_1.InjectRepository)(enrollment_entity_1.Enrollment)),
    __param(3, (0, typeorm_1.InjectRepository)(lesson_progress_entity_1.LessonProgress)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository])
], CoursesService);
//# sourceMappingURL=courses.service.js.map