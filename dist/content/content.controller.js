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
exports.ContentController = void 0;
const common_1 = require("@nestjs/common");
const content_service_1 = require("./content.service");
let ContentController = class ContentController {
    constructor(contentService) {
        this.contentService = contentService;
    }
    async getNotices() {
        return this.contentService.getNotices();
    }
    async getHomework() {
        return this.contentService.getHomework();
    }
    async getTimetable(day) {
        return this.contentService.getTimetable(day);
    }
    async getAttendance() {
        return this.contentService.getAttendance();
    }
    async getQuizSubjects() {
        return this.contentService.getQuizSubjects();
    }
    async getQuizQuestions(subjectId) {
        return this.contentService.getQuizQuestions(subjectId);
    }
    async getSyllabus() {
        return this.contentService.getSyllabus();
    }
    async getExamSchedules() {
        return this.contentService.getExamSchedules();
    }
    async getLeaveRequests() {
        return this.contentService.getLeaveRequests();
    }
    async createLeaveRequest(data) {
        return this.contentService.createLeaveRequest(data);
    }
    async getNotes() {
        return this.contentService.getStudyNotes();
    }
    async getReports() {
        return this.contentService.getReports();
    }
    async getMessages() {
        return this.contentService.getMessages();
    }
    async getFees() {
        return this.contentService.getFees();
    }
    async getExamResults() {
        return this.contentService.getExamResults();
    }
};
exports.ContentController = ContentController;
__decorate([
    (0, common_1.Get)('notices'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], ContentController.prototype, "getNotices", null);
__decorate([
    (0, common_1.Get)('homework'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], ContentController.prototype, "getHomework", null);
__decorate([
    (0, common_1.Get)('timetable'),
    __param(0, (0, common_1.Query)('day')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], ContentController.prototype, "getTimetable", null);
__decorate([
    (0, common_1.Get)('attendance'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], ContentController.prototype, "getAttendance", null);
__decorate([
    (0, common_1.Get)('quiz-subjects'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], ContentController.prototype, "getQuizSubjects", null);
__decorate([
    (0, common_1.Get)('quiz-questions/:subjectId'),
    __param(0, (0, common_1.Param)('subjectId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], ContentController.prototype, "getQuizQuestions", null);
__decorate([
    (0, common_1.Get)('syllabus'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], ContentController.prototype, "getSyllabus", null);
__decorate([
    (0, common_1.Get)('exams'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], ContentController.prototype, "getExamSchedules", null);
__decorate([
    (0, common_1.Get)('leave-requests'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], ContentController.prototype, "getLeaveRequests", null);
__decorate([
    (0, common_1.Post)('leave-requests'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], ContentController.prototype, "createLeaveRequest", null);
__decorate([
    (0, common_1.Get)('notes'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], ContentController.prototype, "getNotes", null);
__decorate([
    (0, common_1.Get)('reports'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], ContentController.prototype, "getReports", null);
__decorate([
    (0, common_1.Get)('messages'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], ContentController.prototype, "getMessages", null);
__decorate([
    (0, common_1.Get)('fees'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], ContentController.prototype, "getFees", null);
__decorate([
    (0, common_1.Get)('exam-results'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], ContentController.prototype, "getExamResults", null);
exports.ContentController = ContentController = __decorate([
    (0, common_1.Controller)('content'),
    __metadata("design:paramtypes", [content_service_1.ContentService])
], ContentController);
//# sourceMappingURL=content.controller.js.map