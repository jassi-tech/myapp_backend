"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ContentModule = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const content_service_1 = require("./content.service");
const content_controller_1 = require("./content.controller");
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
let ContentModule = class ContentModule {
};
exports.ContentModule = ContentModule;
exports.ContentModule = ContentModule = __decorate([
    (0, common_1.Module)({
        imports: [
            typeorm_1.TypeOrmModule.forFeature([
                notice_entity_1.Notice,
                homework_entity_1.Homework,
                timetable_entity_1.TimetableEntry,
                attendance_entity_1.Attendance,
                quiz_subject_entity_1.QuizSubject,
                quiz_question_entity_1.QuizQuestion,
                syllabus_topic_entity_1.SyllabusTopic,
                exam_schedule_entity_1.ExamSchedule,
                leave_request_entity_1.LeaveRequest,
                study_note_entity_1.StudyNote,
                report_entity_1.ReportItem,
                message_entity_1.Message,
                fee_entity_1.Fee,
                exam_result_entity_1.ExamResult,
            ]),
        ],
        controllers: [content_controller_1.ContentController],
        providers: [content_service_1.ContentService],
        exports: [content_service_1.ContentService],
    })
], ContentModule);
//# sourceMappingURL=content.module.js.map