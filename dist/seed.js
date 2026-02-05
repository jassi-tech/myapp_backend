"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const core_1 = require("@nestjs/core");
const app_module_1 = require("./app.module");
const courses_service_1 = require("./courses/courses.service");
const content_service_1 = require("./content/content.service");
async function bootstrap() {
    const app = await core_1.NestFactory.createApplicationContext(app_module_1.AppModule);
    const coursesService = app.get(courses_service_1.CoursesService);
    const contentService = app.get(content_service_1.ContentService);
    const COURSES_TO_SEED = [
        {
            title: "Mastering React Native Animation",
            instructor: "Sarah Johnson",
            instructorAvatar: "https://i.pravatar.cc/150?u=sarah",
            description: "Learn advanced animation techniques in React Native to create stunning user experiences. This course covers everything from simple transitions to complex gesture-based interactions.",
            duration: "8h 15m",
            price: 10.99,
            originalPrice: 32.0,
            rating: 4.8,
            category: "Development",
            thumbnail: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=2670&auto=format&fit=crop",
            level: "Advanced",
            studentsCount: 1234,
            reviewsCount: 45,
            isTopAuthor: true,
            lessons: [
                { title: "Introduction to Animations", duration: "12:30", order: 1, videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4", isFree: true, isPreview: true },
                { title: "Understanding Animated API", duration: "18:45", order: 2, videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4", isPreview: false },
                { title: "Spring Animations", duration: "15:20", order: 3, videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4", isPreview: false },
                { title: "Timing Animations", duration: "20:10", order: 4, videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4", isPreview: false },
                { title: "Gesture-Based Animations", duration: "25:30", order: 5, videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4", isPreview: false },
            ]
        },
        {
            title: "Fullstack Development with Expo",
            instructor: "Michael Chen",
            instructorAvatar: "https://i.pravatar.cc/150?u=michael",
            description: "Build complete mobile applications with Expo and modern backend technologies. A comprehensive guide to building scalable apps.",
            duration: "12h 45m",
            price: 10.99,
            originalPrice: 32.0,
            rating: 4.9,
            category: "Design",
            thumbnail: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=2672&auto=format&fit=crop",
            level: "Intermediate",
            studentsCount: 2156,
            reviewsCount: 120,
            isTopAuthor: true,
            lessons: [
                { title: "Getting Started with Expo", duration: "10:00", order: 1, videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4", isFree: true, isPreview: true },
                { title: "Setting Up Backend", duration: "22:15", order: 2, videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4", isPreview: false },
                { title: "API Integration", duration: "18:30", order: 3, videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4", isPreview: false },
            ]
        },
        {
            title: "TypeScript for Beginners",
            instructor: "Elena Rodriguez",
            instructorAvatar: "https://i.pravatar.cc/150?u=elena",
            description: "Master TypeScript fundamentals and advanced concepts for modern development. Essential for any React Native developer.",
            duration: "6h",
            price: 59.99,
            originalPrice: 89.0,
            rating: 4.7,
            category: "Development",
            thumbnail: "https://images.unsplash.com/photo-1516116216624-53e697fedbea?q=80&w=2728&auto=format&fit=crop",
            level: "Beginner",
            studentsCount: 3421,
            reviewsCount: 85,
            isTopAuthor: false,
            lessons: [
                { title: "TypeScript Basics", duration: "14:20", order: 1, videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4", isFree: true, isPreview: true },
                { title: "Types and Interfaces", duration: "16:45", order: 2, videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4", isPreview: false },
                { title: "Generics", duration: "19:30", order: 3, videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4", isPreview: false },
            ]
        },
        {
            title: "UI/UX Design Fundamentals",
            instructor: "Amanda Foster",
            instructorAvatar: "https://i.pravatar.cc/150?u=amanda",
            description: "Learn the principles of great UI/UX design. Create beautiful, user-friendly interfaces that users love.",
            duration: "7h 45m",
            price: 44.99,
            originalPrice: 79.0,
            rating: 4.8,
            category: "Design",
            thumbnail: "https://images.unsplash.com/photo-1561070791-2526d30994b5?q=80&w=2664&auto=format&fit=crop",
            level: "Beginner",
            studentsCount: 2890,
            reviewsCount: 65,
            isTopAuthor: false,
            lessons: [
                { title: "Design Principles", duration: "15:00", order: 1, videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4", isFree: true, isPreview: true },
                { title: "Color Theory", duration: "12:45", order: 2, videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4", isPreview: false },
            ]
        },
        {
            title: "Nutrition & Wellness Fundamentals",
            instructor: "Dr. Lisa Anderson",
            instructorAvatar: "https://i.pravatar.cc/150?u=lisa",
            description: "Science-based nutrition and wellness strategies for optimal health",
            duration: "7h 30m",
            price: 44.99,
            originalPrice: 69.0,
            rating: 4.9,
            category: "Health",
            thumbnail: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?q=80&w=2653&auto=format&fit=crop",
            level: "Beginner",
            studentsCount: 13456,
            reviewsCount: 156,
            isTopAuthor: true,
            lessons: [
                { title: "Nutrition Basics", duration: "14:20", order: 1, videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4", isFree: true, isPreview: true },
                { title: "Macronutrients", duration: "16:45", order: 2, videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4", isPreview: false },
                { title: "Micronutrients & Vitamins", duration: "15:30", order: 3, videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4", isPreview: false },
                { title: "Meal Planning", duration: "17:10", order: 4, videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4", isPreview: false },
                { title: "Healthy Eating Habits", duration: "14:55", order: 5, videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4", isPreview: false },
                { title: "Wellness Lifestyle", duration: "18:40", order: 6, videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4", isPreview: false },
            ]
        }
    ];
    const NOTICES_TO_SEED = [
        { title: "Mid-term Examinations", content: "The mid-term exams will start from Nov 15th. Please check your timetable.", category: "Important", authorName: "Principal", authorRole: "Administration" },
        { title: "Sports Day 2026", content: "Annual sports meet is scheduled for next month. Register your names now.", category: "Event", authorName: "Athletics Dept", authorRole: "Coordinator" },
        { title: "New Course Available!", content: "Check out our new \"React Native Masterclass\" course.", category: "Academic", authorName: "Study Dept", authorRole: "Admin", date: new Date(Date.now() - 7200000) },
    ];
    const HOMEWORK_TO_SEED = [
        { subject: "Mathematics", title: "Algebra Chapter 5", description: "Solve exercises 5.1 and 5.2", dueDate: new Date(Date.now() + 86400000 * 3), status: "Pending", priority: "High" },
        { subject: "Physics", title: "Biology Lab Report", description: "Write up the experiment findings from yesterday's lab", dueDate: new Date(Date.now() + 86400000 * 7), status: "Start", priority: "Medium" }
    ];
    const TIMETABLE_TO_SEED = [
        { day: "Mon", time: "08:00 - 08:45 AM", subject: "Mathematics", teacher: "Dr. Smith", room: "Room 101", icon: "calculator-outline", color: "#e0f2fe" },
        { day: "Mon", time: "08:45 - 09:30 AM", subject: "Physics", teacher: "Prof. Johnson", room: "Lab 2", icon: "flash-outline", color: "#fef2f2" },
        { day: "Tue", time: "08:00 - 08:45 AM", subject: "Biology", teacher: "Dr. Wilson", room: "Bio Lab", icon: "leaf-outline", color: "#f0fdf4" }
    ];
    const ATTENDANCE_TO_SEED = {
        present: 145,
        absent: 5,
        leave: 2,
        holiday: 12,
        totalDays: 164,
        percentage: 88.4,
        studentId: 'current_student'
    };
    const QUIZ_DATA = [
        {
            label: "Mathematics", icon: "calculator-outline", color: "#e0f2fe", iconColor: "#0ea5e9",
            questions: [
                { question: "What is 15 + 27?", options: ["32", "42", "52", "45"], correct: 1 },
                { question: "What is the value of Pi (to 2 decimal places)?", options: ["3.12", "3.16", "3.14", "3.18"], correct: 2 },
                { question: "What is the square root of 144?", options: ["10", "11", "12", "13"], correct: 2 },
            ]
        },
        {
            label: "Science", icon: "flask-outline", color: "#f0fdf4", iconColor: "#22c55e",
            questions: [
                { question: "What is the chemical symbol for Water?", options: ["H2O", "O2", "CO2", "HO2"], correct: 0 },
            ]
        }
    ];
    const SYLLABUS_TO_SEED = [
        { subject: 'Mathematics', topics: [{ title: 'Algebra', completed: true }, { title: 'Geometry', completed: false }, { title: 'Trigonometry', completed: false }], progress: 0.33, color: '#e0f2fe', iconColor: '#0284c7', icon: 'calculator-outline' },
        { subject: 'Science', topics: [{ title: 'Matter', completed: true }, { title: 'Energy', completed: true }, { title: 'Living Organisms', completed: false }], progress: 0.66, color: '#f0fdf4', iconColor: '#16a34a', icon: 'flask-outline' },
    ];
    const EXAMS_TO_SEED = [
        { title: 'Mid-Term Maths', date: '2023-11-10', time: '09:00 AM', subject: 'Mathematics', room: 'Hall A', status: 'Upcoming' },
        { title: 'Mid-Term Physics', date: '2023-11-12', time: '09:00 AM', subject: 'Physics', room: 'Hall B', status: 'Upcoming' },
        { title: 'Unit Test 1', date: '2023-09-15', time: '10:00 AM', subject: 'English', room: 'Class 10-A', status: 'Completed' },
    ];
    const LEAVE_TO_SEED = [
        { type: 'Sick Leave', fromDate: '2023-09-10', toDate: '2023-09-12', reason: 'High fever', status: 'Approved' },
        { type: 'Casual Leave', fromDate: '2023-10-05', toDate: '2023-10-06', reason: 'Family function', status: 'Pending' },
    ];
    const NOTES_TO_SEED = [
        { title: 'Algebra Formulas', subject: 'Mathematics', date: '2023-10-01', size: '2.5 MB', format: 'PDF', url: '#' },
        { title: 'Newton Laws', subject: 'Physics', date: '2023-09-25', size: '1.2 MB', format: 'DOC', url: '#' },
    ];
    const REPORTS_TO_SEED = [
        { name: "Medical Board Exam Result", status: "Completed", date: "2023-08-15" },
        { name: "Semester 1 Transcript", status: "Review", date: "2023-09-01" },
        { name: "Lab Report - Biology", status: "Pending", date: "2023-10-25" },
    ];
    const MESSAGES_TO_SEED = [
        { sender: "Principal Office", subject: "Annual Day Celebration", content: "Dear parents, we are pleased to invite you to our Annual Day Celebration on Feb 15th.", priority: "high", isRead: false },
        { sender: "Class Teacher", subject: "Parent-Teacher Meeting", content: "Reminder for the monthly PTM scheduled for this Saturday.", priority: "normal", isRead: false },
        { sender: "Accounts Department", subject: "Fee Payment Reminder", content: "Please ensure all pending fees are cleared by Feb 10th.", priority: "normal", isRead: true },
    ];
    const FEES_TO_SEED = [
        { month: "January 2026", amount: "₹5,000", status: "paid", date: "5 Jan 2026", breakdown: [{ label: "Tuition Fee", amount: "₹3,500" }, { label: "Library Fee", amount: "₹500" }, { label: "Lab Fee", amount: "₹1,000" }] },
        { month: "February 2026", amount: "₹5,000", status: "pending", dueDate: "10 Feb 2026", breakdown: [{ label: "Tuition Fee", amount: "₹3,500" }, { label: "Library Fee", amount: "₹500" }, { label: "Sports Fee", amount: "₹1,000" }] },
    ];
    const EXAM_RESULTS_TO_SEED = [
        { subject: "Mathematics", marks: 85, total: 100, grade: "A", examTitle: "Mid-Term Examination" },
        { subject: "Science", marks: 92, total: 100, grade: "A+", examTitle: "Mid-Term Examination" },
        { subject: "English", marks: 78, total: 100, grade: "B+", examTitle: "Mid-Term Examination" },
    ];
    console.log('Seeding data...');
    for (const courseData of COURSES_TO_SEED) {
        const { lessons, ...data } = courseData;
        const course = await coursesService.create(data);
        for (const lessonData of lessons) {
            await coursesService.addLesson(course.id, lessonData);
        }
    }
    for (const notice of NOTICES_TO_SEED)
        await contentService.createNotice(notice);
    for (const hw of HOMEWORK_TO_SEED)
        await contentService.createHomework(hw);
    for (const entry of TIMETABLE_TO_SEED)
        await contentService.createTimetableEntry(entry);
    await contentService.createAttendance(ATTENDANCE_TO_SEED);
    for (const syllabus of SYLLABUS_TO_SEED)
        await contentService.createSyllabusTopic(syllabus);
    for (const exam of EXAMS_TO_SEED)
        await contentService.createExamSchedule(exam);
    for (const note of NOTES_TO_SEED)
        await contentService.createStudyNote(note);
    for (const report of REPORTS_TO_SEED)
        await contentService.createReport(report);
    for (const msg of MESSAGES_TO_SEED)
        await contentService.createMessage(msg);
    for (const fee of FEES_TO_SEED)
        await contentService.createFee(fee);
    for (const result of EXAM_RESULTS_TO_SEED)
        await contentService.createExamResult(result);
    for (const subjectData of QUIZ_DATA) {
        const { questions, ...data } = subjectData;
        const subject = await contentService.createQuizSubject(data);
        for (const q of questions) {
            await contentService.createQuizQuestion({ ...q, subject });
        }
    }
    console.log('Seeding complete!');
    await app.close();
}
bootstrap().catch(err => {
    console.error('Seeding failed:', err);
    process.exit(1);
});
//# sourceMappingURL=seed.js.map