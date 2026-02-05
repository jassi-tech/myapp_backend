import { Controller, Get, Post, Body, Query, Param } from '@nestjs/common';
import { ContentService } from './content.service';
import { LeaveRequest } from './leave-request.entity';

@Controller('content')
export class ContentController {
  constructor(private readonly contentService: ContentService) {}

  @Get('notices')
  async getNotices() {
    return this.contentService.getNotices();
  }

  @Get('homework')
  async getHomework() {
    return this.contentService.getHomework();
  }

  @Get('timetable')
  async getTimetable(@Query('day') day?: string) {
    return this.contentService.getTimetable(day);
  }

  @Get('attendance')
  async getAttendance() {
    return this.contentService.getAttendance();
  }

  @Get('quiz-subjects')
  async getQuizSubjects() {
    return this.contentService.getQuizSubjects();
  }

  @Get('quiz-questions/:subjectId')
  async getQuizQuestions(@Param('subjectId') subjectId: string) {
    return this.contentService.getQuizQuestions(subjectId);
  }

  @Get('syllabus')
  async getSyllabus() {
    return this.contentService.getSyllabus();
  }

  @Get('exams')
  async getExamSchedules() {
    return this.contentService.getExamSchedules();
  }

  @Get('leave-requests')
  async getLeaveRequests() {
    return this.contentService.getLeaveRequests();
  }

  @Post('leave-requests')
  async createLeaveRequest(@Body() data: Partial<LeaveRequest>) {
    return this.contentService.createLeaveRequest(data);
  }

  @Get('notes')
  async getNotes() {
    return this.contentService.getStudyNotes();
  }

  @Get('reports')
  async getReports() {
    return this.contentService.getReports();
  }

  @Get('messages')
  async getMessages() {
    return this.contentService.getMessages();
  }

  @Get('fees')
  async getFees() {
    return this.contentService.getFees();
  }

  @Get('exam-results')
  async getExamResults() {
    return this.contentService.getExamResults();
  }
}
