import { ContentService } from './content.service';
import { LeaveRequest } from './leave-request.entity';
export declare class ContentController {
    private readonly contentService;
    constructor(contentService: ContentService);
    getNotices(): Promise<import("./notice.entity").Notice[]>;
    getHomework(): Promise<import("./homework.entity").Homework[]>;
    getTimetable(day?: string): Promise<import("./timetable.entity").TimetableEntry[]>;
    getAttendance(): Promise<import("./attendance.entity").Attendance | null>;
    getQuizSubjects(): Promise<import("./quiz-subject.entity").QuizSubject[]>;
    getQuizQuestions(subjectId: string): Promise<import("./quiz-question.entity").QuizQuestion[]>;
    getSyllabus(): Promise<import("./syllabus-topic.entity").SyllabusTopic[]>;
    getExamSchedules(): Promise<import("./exam-schedule.entity").ExamSchedule[]>;
    getLeaveRequests(): Promise<LeaveRequest[]>;
    createLeaveRequest(data: Partial<LeaveRequest>): Promise<LeaveRequest>;
    getNotes(): Promise<import("./study-note.entity").StudyNote[]>;
    getReports(): Promise<import("./report.entity").ReportItem[]>;
    getMessages(): Promise<import("./message.entity").Message[]>;
    getFees(): Promise<import("./fee.entity").Fee[]>;
    getExamResults(): Promise<import("./exam-result.entity").ExamResult[]>;
}
