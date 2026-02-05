import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CoursesService } from './courses.service';
import { CoursesController } from './courses.controller';
import { Course } from './course.entity';
import { Lesson } from './lesson.entity';
import { Enrollment } from './enrollment.entity';
import { LessonProgress } from './lesson-progress.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Course, Lesson, Enrollment, LessonProgress])],
  controllers: [CoursesController],
  providers: [CoursesService],
  exports: [CoursesService],
})
export class CoursesModule {}
