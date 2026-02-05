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
exports.ContentService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const notice_entity_1 = require("./notice.entity");
const homework_entity_1 = require("./homework.entity");
const timetable_entity_1 = require("./timetable.entity");
const attendance_entity_1 = require("./attendance.entity");
const quiz_subject_entity_1 = require("./quiz-subject.entity");
const quiz_question_entity_1 = require("./quiz-question.entity");
const syllabus_topic_entity_1 = require("./syllabus-topic.entity");
const exam_schedule_entity_1 = require("./exam-schedule.entity");
const leave_request_entity_1 = require("./leave-request.entity");
const study_note_entity_1 = require("./study-note.entity");
const report_entity_1 = require("./report.entity");
const message_entity_1 = require("./message.entity");
const fee_entity_1 = require("./fee.entity");
const exam_result_entity_1 = require("./exam-result.entity");
let ContentService = class ContentService {
    constructor(noticeRepository, homeworkRepository, timetableRepository, attendanceRepository, quizSubjectRepository, quizQuestionRepository, syllabusTopicRepository, examScheduleRepository, leaveRequestRepository, studyNoteRepository, reportRepository, messageRepository, feeRepository, examResultRepository) {
        this.noticeRepository = noticeRepository;
        this.homeworkRepository = homeworkRepository;
        this.timetableRepository = timetableRepository;
        this.attendanceRepository = attendanceRepository;
        this.quizSubjectRepository = quizSubjectRepository;
        this.quizQuestionRepository = quizQuestionRepository;
        this.syllabusTopicRepository = syllabusTopicRepository;
        this.examScheduleRepository = examScheduleRepository;
        this.leaveRequestRepository = leaveRequestRepository;
        this.studyNoteRepository = studyNoteRepository;
        this.reportRepository = reportRepository;
        this.messageRepository = messageRepository;
        this.feeRepository = feeRepository;
        this.examResultRepository = examResultRepository;
    }
    async getNotices() {
        return this.noticeRepository.find({ order: { date: 'DESC' } });
    }
    async getHomework() {
        return this.homeworkRepository.find({ order: { dueDate: 'ASC' } });
    }
    async getTimetable(day) {
        const where = day ? { day } : {};
        return this.timetableRepository.find({ where });
    }
    async getAttendance(studentId = 'current_student') {
        return this.attendanceRepository.findOne({ where: { studentId } });
    }
    async getQuizSubjects() {
        return this.quizSubjectRepository.find({ relations: ['questions'] });
    }
    async getQuizQuestions(subjectId) {
        return this.quizQuestionRepository.find({
            where: { subject: { id: subjectId } },
        });
    }
    async getSyllabus() {
        return this.syllabusTopicRepository.find();
    }
    async getExamSchedules() {
        return this.examScheduleRepository.find({ order: { date: 'ASC' } });
    }
    async getLeaveRequests() {
        return this.leaveRequestRepository.find({ order: { appliedOn: 'DESC' } });
    }
    async createLeaveRequest(data) {
        return this.leaveRequestRepository.save(this.leaveRequestRepository.create(data));
    }
    async getStudyNotes() {
        return this.studyNoteRepository.find();
    }
    async getReports() {
        return this.reportRepository.find({ order: { date: 'DESC' } });
    }
    async getMessages() {
        return this.messageRepository.find({ order: { date: 'DESC' } });
    }
    async getFees() {
        return this.feeRepository.find();
    }
    async getExamResults() {
        return this.examResultRepository.find();
    }
    async createNotice(data) {
        return this.noticeRepository.save(this.noticeRepository.create(data));
    }
    async createHomework(data) {
        return this.homeworkRepository.save(this.homeworkRepository.create(data));
    }
    async createTimetableEntry(data) {
        return this.timetableRepository.save(this.timetableRepository.create(data));
    }
    async createAttendance(data) {
        return this.attendanceRepository.save(this.attendanceRepository.create(data));
    }
    async createQuizSubject(data) {
        return this.quizSubjectRepository.save(this.quizSubjectRepository.create(data));
    }
    async createQuizQuestion(data) {
        return this.quizQuestionRepository.save(this.quizQuestionRepository.create(data));
    }
    async createSyllabusTopic(data) {
        return this.syllabusTopicRepository.save(this.syllabusTopicRepository.create(data));
    }
    async createExamSchedule(data) {
        return this.examScheduleRepository.save(this.examScheduleRepository.create(data));
    }
    async createStudyNote(data) {
        return this.studyNoteRepository.save(this.studyNoteRepository.create(data));
    }
    async createReport(data) {
        return this.reportRepository.save(this.reportRepository.create(data));
    }
    async createMessage(data) {
        return this.messageRepository.save(this.messageRepository.create(data));
    }
    async createFee(data) {
        return this.feeRepository.save(this.feeRepository.create(data));
    }
    async createExamResult(data) {
        return this.examResultRepository.save(this.examResultRepository.create(data));
    }
};
exports.ContentService = ContentService;
exports.ContentService = ContentService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(notice_entity_1.Notice)),
    __param(1, (0, typeorm_1.InjectRepository)(homework_entity_1.Homework)),
    __param(2, (0, typeorm_1.InjectRepository)(timetable_entity_1.TimetableEntry)),
    __param(3, (0, typeorm_1.InjectRepository)(attendance_entity_1.Attendance)),
    __param(4, (0, typeorm_1.InjectRepository)(quiz_subject_entity_1.QuizSubject)),
    __param(5, (0, typeorm_1.InjectRepository)(quiz_question_entity_1.QuizQuestion)),
    __param(6, (0, typeorm_1.InjectRepository)(syllabus_topic_entity_1.SyllabusTopic)),
    __param(7, (0, typeorm_1.InjectRepository)(exam_schedule_entity_1.ExamSchedule)),
    __param(8, (0, typeorm_1.InjectRepository)(leave_request_entity_1.LeaveRequest)),
    __param(9, (0, typeorm_1.InjectRepository)(study_note_entity_1.StudyNote)),
    __param(10, (0, typeorm_1.InjectRepository)(report_entity_1.ReportItem)),
    __param(11, (0, typeorm_1.InjectRepository)(message_entity_1.Message)),
    __param(12, (0, typeorm_1.InjectRepository)(fee_entity_1.Fee)),
    __param(13, (0, typeorm_1.InjectRepository)(exam_result_entity_1.ExamResult)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository])
], ContentService);
//# sourceMappingURL=content.service.js.map