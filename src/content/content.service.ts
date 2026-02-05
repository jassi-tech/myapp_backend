import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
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

@Injectable()
export class ContentService {
  constructor(
    @InjectRepository(Notice)
    private noticeRepository: Repository<Notice>,
    @InjectRepository(Homework)
    private homeworkRepository: Repository<Homework>,
    @InjectRepository(TimetableEntry)
    private timetableRepository: Repository<TimetableEntry>,
    @InjectRepository(Attendance)
    private attendanceRepository: Repository<Attendance>,
    @InjectRepository(QuizSubject)
    private quizSubjectRepository: Repository<QuizSubject>,
    @InjectRepository(QuizQuestion)
    private quizQuestionRepository: Repository<QuizQuestion>,
    @InjectRepository(SyllabusTopic)
    private syllabusTopicRepository: Repository<SyllabusTopic>,
    @InjectRepository(ExamSchedule)
    private examScheduleRepository: Repository<ExamSchedule>,
    @InjectRepository(LeaveRequest)
    private leaveRequestRepository: Repository<LeaveRequest>,
    @InjectRepository(StudyNote)
    private studyNoteRepository: Repository<StudyNote>,
    @InjectRepository(ReportItem)
    private reportRepository: Repository<ReportItem>,
    @InjectRepository(Message)
    private messageRepository: Repository<Message>,
    @InjectRepository(Fee)
    private feeRepository: Repository<Fee>,
    @InjectRepository(ExamResult)
    private examResultRepository: Repository<ExamResult>,
  ) {}

  async getNotices(): Promise<Notice[]> {
    return this.noticeRepository.find({ order: { date: 'DESC' } });
  }

  async getHomework(): Promise<Homework[]> {
    return this.homeworkRepository.find({ order: { dueDate: 'ASC' } });
  }

  async getTimetable(day?: string): Promise<TimetableEntry[]> {
    const where = day ? { day } : {};
    return this.timetableRepository.find({ where });
  }

  async getAttendance(studentId: string = 'current_student'): Promise<Attendance | null> {
    return this.attendanceRepository.findOne({ where: { studentId } });
  }

  async getQuizSubjects(): Promise<QuizSubject[]> {
    return this.quizSubjectRepository.find({ relations: ['questions'] });
  }

  async getQuizQuestions(subjectId: string): Promise<QuizQuestion[]> {
    return this.quizQuestionRepository.find({
      where: { subject: { id: subjectId } },
    });
  }

  async getSyllabus(): Promise<SyllabusTopic[]> {
    return this.syllabusTopicRepository.find();
  }

  async getExamSchedules(): Promise<ExamSchedule[]> {
    return this.examScheduleRepository.find({ order: { date: 'ASC' } });
  }

  async getLeaveRequests(): Promise<LeaveRequest[]> {
    return this.leaveRequestRepository.find({ order: { appliedOn: 'DESC' } });
  }

  async createLeaveRequest(data: Partial<LeaveRequest>): Promise<LeaveRequest> {
    return this.leaveRequestRepository.save(this.leaveRequestRepository.create(data));
  }

  async getStudyNotes(): Promise<StudyNote[]> {
    return this.studyNoteRepository.find();
  }

  async getReports(): Promise<ReportItem[]> {
    return this.reportRepository.find({ order: { date: 'DESC' } });
  }
 
  async getMessages(): Promise<Message[]> {
    return this.messageRepository.find({ order: { date: 'DESC' } });
  }
 
  async getFees(): Promise<Fee[]> {
    return this.feeRepository.find();
  }
 
  async getExamResults(): Promise<ExamResult[]> {
    return this.examResultRepository.find();
  }

  // Admin/Seed methods
  async createNotice(data: Partial<Notice>): Promise<Notice> {
    return this.noticeRepository.save(this.noticeRepository.create(data));
  }

  async createHomework(data: Partial<Homework>): Promise<Homework> {
    return this.homeworkRepository.save(this.homeworkRepository.create(data));
  }

  async createTimetableEntry(data: Partial<TimetableEntry>): Promise<TimetableEntry> {
    return this.timetableRepository.save(this.timetableRepository.create(data));
  }

  async createAttendance(data: Partial<Attendance>): Promise<Attendance> {
    return this.attendanceRepository.save(this.attendanceRepository.create(data));
  }

  async createQuizSubject(data: Partial<QuizSubject>): Promise<QuizSubject> {
    return this.quizSubjectRepository.save(this.quizSubjectRepository.create(data));
  }

  async createQuizQuestion(data: Partial<QuizQuestion>): Promise<QuizQuestion> {
    return this.quizQuestionRepository.save(this.quizQuestionRepository.create(data));
  }

  async createSyllabusTopic(data: Partial<SyllabusTopic>): Promise<SyllabusTopic> {
    return this.syllabusTopicRepository.save(this.syllabusTopicRepository.create(data));
  }

  async createExamSchedule(data: Partial<ExamSchedule>): Promise<ExamSchedule> {
    return this.examScheduleRepository.save(this.examScheduleRepository.create(data));
  }

  async createStudyNote(data: Partial<StudyNote>): Promise<StudyNote> {
    return this.studyNoteRepository.save(this.studyNoteRepository.create(data));
  }

  async createReport(data: Partial<ReportItem>): Promise<ReportItem> {
    return this.reportRepository.save(this.reportRepository.create(data));
  }
 
  async createMessage(data: Partial<Message>): Promise<Message> {
    return this.messageRepository.save(this.messageRepository.create(data));
  }
 
  async createFee(data: Partial<Fee>): Promise<Fee> {
    return this.feeRepository.save(this.feeRepository.create(data));
  }
 
  async createExamResult(data: Partial<ExamResult>): Promise<ExamResult> {
    return this.examResultRepository.save(this.examResultRepository.create(data));
  }
}
