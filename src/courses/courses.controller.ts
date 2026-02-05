import { Controller, Get, Param, Query, Post, UseGuards, Req, Body } from '@nestjs/common';
import { CoursesService } from './courses.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('courses')
export class CoursesController {
  constructor(private readonly coursesService: CoursesService) {}

  @Get()
  async findAll(
    @Query('category') category?: string,
    @Query('search') search?: string,
  ) {
    return this.coursesService.findAll({ category, search });
  }

  @UseGuards(JwtAuthGuard)
  @Get('user/enrolled')
  async getEnrolledCourses(@Req() req) {
    return this.coursesService.getEnrolledCourses(req.user.id);
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    return this.coursesService.findOne(id);
  }

  @Get(':id/lessons')
  async getLessons(@Param('id') id: string) {
    return this.coursesService.getLessons(id);
  }

  @UseGuards(JwtAuthGuard)
  @Post(':id/enroll')
  async enroll(@Param('id') id: string, @Req() req) {
    return this.coursesService.enroll(req.user.id, id);
  }

  @UseGuards(JwtAuthGuard)
  @Post('lessons/:lessonId/progress')
  async updateProgress(
    @Param('lessonId') lessonId: string,
    @Req() req,
    @Body('isCompleted') isCompleted: boolean,
  ) {
    return this.coursesService.updateLessonProgress(req.user.id, lessonId, isCompleted);
  }

  @UseGuards(JwtAuthGuard)
  @Get(':id/progress')
  async getProgress(@Param('id') id: string, @Req() req) {
    return this.coursesService.getLessonProgress(req.user.id, id);
  }
}
