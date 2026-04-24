import { callFunction, useMock } from "./cloudbase";
import {
  dashboardOverview,
  dailyReview,
  knowledgePoints,
  mistakes,
  mockUser,
  plans,
  quiz,
  reportSummary,
  subjects,
  uploadedNotes
} from "./mockData";
import type {
  DailyReview,
  DashboardOverview,
  KnowledgePoint,
  Mistake,
  ReportSummary,
  ReviewQuiz,
  UploadedNote
} from "./types";

async function cloudOrMock<T>(functionName: string, data: Record<string, unknown> | undefined, fallback: T) {
  if (!useMock) {
    const result = await callFunction<T>(functionName, data);
    if (result.success && result.data) return result.data;
  }
  await new Promise((resolve) => setTimeout(resolve, 160));
  return fallback;
}

export async function getCurrentUser() {
  return cloudOrMock("auth_getCurrentUser", undefined, mockUser);
}

export async function getDashboardOverview(): Promise<DashboardOverview> {
  return cloudOrMock("dashboard_getOverview", undefined, dashboardOverview);
}

export async function listDailyReviews() {
  return cloudOrMock("dailyReview_list", undefined, [dailyReview]);
}

export async function getDailyReview(id?: string) {
  return cloudOrMock("dailyReview_get", { id }, dailyReview);
}

export async function saveDailyReview(payload: Partial<DailyReview>) {
  return cloudOrMock("dailyReview_save", { payload }, { ...dailyReview, ...payload, updatedAt: new Date().toISOString() });
}

export async function generateDailyReview(id: string) {
  const generated = {
    ...dailyReview,
    _id: id,
    status: "generated" as const,
    aiSummary: dailyReview.aiSummary,
    aiKeyPoints: dailyReview.aiKeyPoints,
    aiConfusingPoints: dailyReview.aiConfusingPoints,
    aiMemoryTips: dailyReview.aiMemoryTips,
    aiClinicalApplication: dailyReview.aiClinicalApplication,
    aiReviewQuestions: dailyReview.aiReviewQuestions
  };
  return cloudOrMock("dailyReview_generateAIReview", { id }, generated);
}

export async function uploadNote(payload: Partial<UploadedNote>) {
  const note: UploadedNote = {
    _id: `note-${Date.now()}`,
    userId: mockUser.userId,
    dailyReviewId: dailyReview._id,
    fileId: payload.fileId ?? `local://${Date.now()}`,
    fileUrl: payload.fileUrl ?? "",
    fileType: payload.fileType ?? "image/png",
    originalFilename: payload.originalFilename ?? "新上传笔记.png",
    processingStatus: "pending",
    createdAt: new Date().toISOString()
  };
  return cloudOrMock("dailyReview_uploadNote", { payload }, note);
}

export async function listMistakes(filters?: Record<string, string | number | undefined>) {
  let rows = mistakes.filter((item) => !item.isDeleted);
  if (filters?.keyword) {
    const keyword = String(filters.keyword);
    rows = rows.filter((item) => [item.stem, item.knowledgePointName, item.explanation, item.tags.join(" ")].some((text) => text.includes(keyword)));
  }
  if (filters?.subjectName && filters.subjectName !== "全部科目") {
    rows = rows.filter((item) => item.subjectName === filters.subjectName);
  }
  if (filters?.reason && filters.reason !== "全部错因") {
    rows = rows.filter((item) => item.mistakeReason === filters.reason);
  }
  if (filters?.status && filters.status !== "全部状态") {
    rows = rows.filter((item) => item.masteryStatus === filters.status);
  }
  return cloudOrMock("mistakes_list", filters, { items: rows, total: rows.length });
}

export async function saveMistake(payload: Partial<Mistake>) {
  const item = { ...mistakes[0], ...payload, updatedAt: new Date().toISOString() };
  return cloudOrMock("mistakes_save", { payload }, item);
}

export async function deleteMistake(id: string) {
  return cloudOrMock("mistakes_delete", { id }, { id, isDeleted: true });
}

export async function generateSimilarQuestion(id: string) {
  const source = mistakes.find((item) => item._id === id) ?? mistakes[0];
  return cloudOrMock("mistakes_generateSimilarQuestion", { id }, {
    stem: `围绕「${source.knowledgePointName}」生成的同考点变式题：下列说法正确的是（ ）`,
    options: source.options,
    correctAnswer: source.correctAnswer,
    explanation: "这道题用于检查同一知识点是否真正迁移掌握。"
  });
}

export async function getTodayQuiz(): Promise<ReviewQuiz> {
  return cloudOrMock("quiz_getToday", undefined, quiz);
}

export async function generateNightlyQuiz() {
  return cloudOrMock("quiz_generateNightly", undefined, quiz);
}

export async function submitQuizAnswer(payload: Record<string, unknown>) {
  return cloudOrMock("quiz_submitAnswer", payload, { ...payload, saved: true });
}

export async function submitQuiz(id: string, answers?: Record<string, string>) {
  const total = quiz.questions.length;
  const correct = quiz.questions.filter((question) => answers?.[question._id] === question.correctAnswer).length;
  return cloudOrMock("quiz_submit", { id, answers }, {
    ...quiz,
    status: "submitted" as const,
    score: correct * 10,
    accuracyRate: Math.round((correct / total) * 100)
  });
}

export async function getReportSummary(params?: Record<string, string>): Promise<ReportSummary> {
  return cloudOrMock("reports_getSummary", params, reportSummary);
}

export async function generateReport(params?: Record<string, string>) {
  return cloudOrMock("reports_generate", params, reportSummary);
}

export async function listKnowledgePoints(filters?: Record<string, string>) {
  let rows: KnowledgePoint[] = knowledgePoints;
  if (filters?.keyword) rows = rows.filter((item) => item.name.includes(filters.keyword!) || item.description.includes(filters.keyword!));
  if (filters?.subjectName && filters.subjectName !== "全部科目") rows = rows.filter((item) => item.subjectName === filters.subjectName);
  if (filters?.masteryLevel && filters.masteryLevel !== "全部状态") rows = rows.filter((item) => item.masteryLevel === filters.masteryLevel);
  return cloudOrMock("knowledge_list", filters, rows);
}

export async function listNotes() {
  return cloudOrMock("notes_list", undefined, uploadedNotes);
}

export async function listSubjects() {
  return subjects;
}

export async function listPlans() {
  return plans;
}
