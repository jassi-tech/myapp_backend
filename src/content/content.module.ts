import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ContentService } from './content.service';
import { ContentController } from './content.controller';
import { Notice } from './notice.entity';
import { Homework } from './homework.entity';
import { TimetableEntry } from './timetable.entity';
import { Attendance } from './attendance.entity';
import { QuizSubject } from './quiz-subject.entity';
import { QuizQuestion } from './quiz-question.entity';
import { SyllabusTopic } from './syllabus-topic.entity';
import { ExamSchedule } from './exam-schedule.entity';
import { LeaveRequest } from './leave-request.entity';
import { StudyNote } from './study-note.entity';
import { ReportItem } from './report.entity';
import { Message } from './message.entity';
import { Fee } from './fee.entity';
import { ExamResult } from './exam-result.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      Notice,
      Homework,
      TimetableEntry,
      Attendance,
      QuizSubject,
      QuizQuestion,
      SyllabusTopic,
      ExamSchedule,
      LeaveRequest,
      StudyNote,
      ReportItem,
      Message,
      Fee,
      ExamResult,
    ]),
  ],
  controllers: [ContentController],
  providers: [ContentService],
  exports: [ContentService],
})
export class ContentModule {}
