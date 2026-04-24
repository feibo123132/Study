export type ApiResult<T> = {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
};

export type Subject = {
  _id: string;
  name: string;
  code: string;
  description?: string;
  orderIndex: number;
};

export type Chapter = {
  _id: string;
  subjectId: string;
  subjectName: string;
  name: string;
  orderIndex: number;
};

export type KnowledgePoint = {
  _id: string;
  userId: string;
  subjectId: string;
  subjectName: string;
  chapterId: string;
  chapterName: string;
  name: string;
  description: string;
  masteryLevel: "unknown" | "weak" | "basic" | "mastered";
  importanceLevel: number;
  mistakeCount: number;
  reviewCount: number;
  lastReviewedAt?: string;
  nextReviewAt?: string;
};

export type UploadedNote = {
  _id: string;
  userId: string;
  dailyReviewId?: string;
  fileId: string;
  fileUrl: string;
  fileType: string;
  originalFilename: string;
  processingStatus: "pending" | "processing" | "completed" | "failed";
  createdAt: string;
};

export type ReviewQuestion = {
  id: string;
  questionType: "single_choice" | "multiple_choice" | "true_false" | "short_answer" | "case_analysis";
  stem: string;
  options?: string[];
  answer: string;
  explanation: string;
};

export type DailyReview = {
  _id: string;
  userId: string;
  date: string;
  subjectId: string;
  subjectName: string;
  chapterId: string;
  chapterName: string;
  teacherName: string;
  courseName: string;
  learnedContent: string;
  unclearPoints: string;
  didPractice: boolean;
  practiceCount: number;
  accuracyRate: number;
  mistakeCount: number;
  linkedMistakeIds: string[];
  uploadedNoteIds: string[];
  aiSummary?: string;
  aiKeyPoints?: string[];
  aiConfusingPoints?: string[];
  aiMemoryTips?: string[];
  aiClinicalApplication?: string[];
  aiReviewQuestions?: ReviewQuestion[];
  status: "draft" | "generated" | "completed";
  createdAt: string;
  updatedAt: string;
};

export type MistakeReason =
  | "concept_unclear"
  | "memory_confusion"
  | "careless"
  | "misread_question"
  | "calculation_error"
  | "knowledge_gap"
  | "other";

export type Mistake = {
  _id: string;
  userId: string;
  sourceType: "manual" | "quiz" | "past_exam" | "daily_review";
  sourceTitle: string;
  subjectId: string;
  subjectName: string;
  chapterId: string;
  chapterName: string;
  knowledgePointId: string;
  knowledgePointName: string;
  questionType: ReviewQuestion["questionType"];
  stem: string;
  options: string[];
  userAnswer: string;
  correctAnswer: string;
  explanation: string;
  mistakeReason: MistakeReason;
  masteryStatus: "unmastered" | "need_review" | "mastered";
  reviewCount: number;
  lastReviewedAt?: string;
  nextReviewAt?: string;
  tags: string[];
  isFavorite: boolean;
  isDeleted: boolean;
  createdAt: string;
  updatedAt: string;
};

export type QuizQuestion = {
  _id: string;
  quizId: string;
  subjectId: string;
  subjectName: string;
  chapterId: string;
  chapterName: string;
  knowledgePointId: string;
  knowledgePointName: string;
  questionType: ReviewQuestion["questionType"];
  stem: string;
  options: string[];
  correctAnswer: string;
  explanation: string;
  difficulty: "easy" | "medium" | "hard";
  orderIndex: number;
};

export type ReviewQuiz = {
  _id: string;
  userId: string;
  date: string;
  title: string;
  status: "pending" | "in_progress" | "submitted" | "reviewed";
  totalQuestions: number;
  estimatedMinutes: number;
  score?: number;
  accuracyRate?: number;
  aiGenerationReason: string;
  coveredKnowledgePoints: string[];
  questions: QuizQuestion[];
};

export type DashboardOverview = {
  stats: {
    reviewStatus: "已完成" | "未完成";
    newMistakes: number;
    pendingQuizQuestions: number;
    studyHours: number;
    streakDays: number;
  };
  mastery: Array<{ name: string; value: number; count: number; color: string }>;
  weakChapters: Array<{ chapter: string; subject: string; accuracy: number }>;
  mistakeReasons: Array<{ name: string; value: number; color: string }>;
  latestMistakes: Mistake[];
  nightlyQuizPreview: {
    focus: string[];
    totalQuestions: number;
    estimatedMinutes: number;
    type: string;
  };
};

export type ReportSummary = {
  stats: Array<{ label: string; value: string; sub: string; tone: string }>;
  subjectMastery: Array<{ subject: string; mastery: number; average: number; change: number }>;
  mistakeTrend: Array<{ date: string; mistakes: number; accuracy: number }>;
  reasonDistribution: Array<{ name: string; value: number; color: string }>;
  weakChapters: Array<{ chapter: string; errorRate: number }>;
  knowledgeStatus: Array<{ name: string; value: number; color: string }>;
  heatmap: Array<{ day: string; hours: number[] }>;
  achievements: Array<{ title: string; value: string; description: string; tone: string }>;
  aiAdvice: string[];
};
