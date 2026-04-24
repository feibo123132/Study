import type {
  Chapter,
  DailyReview,
  DashboardOverview,
  KnowledgePoint,
  Mistake,
  ReportSummary,
  ReviewQuiz,
  Subject,
  UploadedNote
} from "./types";

export const mockUser = {
  userId: "mock-user-001",
  nickname: "医学生",
  role: "student",
  avatarUrl: ""
};

export const subjects: Subject[] = [
  { _id: "sub-physiology", name: "生理学", code: "physiology", orderIndex: 1 },
  { _id: "sub-biochemistry", name: "生物化学", code: "biochemistry", orderIndex: 2 },
  { _id: "sub-pathology", name: "病理学", code: "pathology", orderIndex: 3 },
  { _id: "sub-internal", name: "内科学", code: "internal", orderIndex: 4 },
  { _id: "sub-surgery", name: "外科学", code: "surgery", orderIndex: 5 }
];

export const chapters: Chapter[] = [
  { _id: "chap-resp", subjectId: "sub-internal", subjectName: "内科学", name: "呼吸系统疾病", orderIndex: 1 },
  { _id: "chap-cardio", subjectId: "sub-internal", subjectName: "内科学", name: "循环系统疾病", orderIndex: 2 },
  { _id: "chap-digestive", subjectId: "sub-internal", subjectName: "内科学", name: "消化系统疾病", orderIndex: 3 },
  { _id: "chap-renal", subjectId: "sub-internal", subjectName: "内科学", name: "泌尿系统疾病", orderIndex: 4 },
  { _id: "chap-endo", subjectId: "sub-internal", subjectName: "内科学", name: "内分泌系统疾病", orderIndex: 5 },
  { _id: "chap-cell", subjectId: "sub-physiology", subjectName: "生理学", name: "细胞基本功能", orderIndex: 1 },
  { _id: "chap-blood", subjectId: "sub-physiology", subjectName: "生理学", name: "血液", orderIndex: 2 },
  { _id: "chap-circulation", subjectId: "sub-physiology", subjectName: "生理学", name: "血液循环", orderIndex: 3 },
  { _id: "chap-path-cell", subjectId: "sub-pathology", subjectName: "病理学", name: "细胞和组织的适应、损伤与修复", orderIndex: 1 },
  { _id: "chap-inflammation", subjectId: "sub-pathology", subjectName: "病理学", name: "炎症", orderIndex: 3 }
];

const knowledgeNames = [
  ["肺炎链球菌肺炎的临床表现", "内科学", "呼吸系统疾病", "mastered", 2],
  ["支原体肺炎的特点", "内科学", "呼吸系统疾病", "basic", 3],
  ["COPD 诊断标准", "内科学", "呼吸系统疾病", "weak", 5],
  ["支气管哮喘急性发作处理", "内科学", "呼吸系统疾病", "weak", 4],
  ["肾病综合征诊断标准", "内科学", "泌尿系统疾病", "weak", 6],
  ["急性肾炎与急进性肾炎鉴别", "内科学", "泌尿系统疾病", "basic", 3],
  ["心力衰竭临床表现", "内科学", "循环系统疾病", "basic", 4],
  ["肝硬化并发症", "内科学", "消化系统疾病", "weak", 4],
  ["糖尿病并发症", "内科学", "内分泌系统疾病", "basic", 2],
  ["心输出量影响因素", "生理学", "血液循环", "mastered", 1],
  ["细胞水肿", "病理学", "细胞和组织的适应、损伤与修复", "weak", 5],
  ["炎症介质", "病理学", "炎症", "basic", 2]
] as const;

export const knowledgePoints: KnowledgePoint[] = knowledgeNames.map((item, index) => {
  const subject = subjects.find((sub) => sub.name === item[1]) ?? subjects[0];
  const chapter = chapters.find((chap) => chap.name === item[2]) ?? chapters[0];
  return {
    _id: `kp-${index + 1}`,
    userId: mockUser.userId,
    subjectId: subject._id,
    subjectName: item[1],
    chapterId: chapter._id,
    chapterName: item[2],
    name: item[0],
    description: `${item[0]} 是西综复习中的高频考点，建议结合错题和临床表现反复回顾。`,
    masteryLevel: item[3],
    importanceLevel: Math.min(5, 3 + (index % 3)),
    mistakeCount: item[4],
    reviewCount: 2 + index,
    lastReviewedAt: "2024-05-15T21:20:00.000Z",
    nextReviewAt: "2024-05-16T21:00:00.000Z"
  };
});

export const mistakes: Mistake[] = [
  {
    _id: "mistake-1",
    userId: mockUser.userId,
    sourceType: "past_exam",
    sourceTitle: "2024 模拟卷 · 内科学",
    subjectId: "sub-internal",
    subjectName: "内科学",
    chapterId: "chap-resp",
    chapterName: "呼吸系统疾病",
    knowledgePointId: "kp-3",
    knowledgePointName: "COPD 诊断标准",
    questionType: "single_choice",
    stem: "关于慢性阻塞性肺疾病的叙述，错误的是（ ）",
    options: ["持续气流受限不完全可逆", "早期症状多不明显，常在体检时发现", "吸烟是最重要的危险因素", "主要表现为慢性咳嗽、咳痰、气促", "最终可出现肺源性心脏病"],
    userAnswer: "B",
    correctAnswer: "B",
    explanation: "COPD 早期可仅有慢性咳嗽咳痰，并不一定通过体检发现；肺功能检查是诊断关键。",
    mistakeReason: "concept_unclear",
    masteryStatus: "unmastered",
    reviewCount: 1,
    lastReviewedAt: "",
    nextReviewAt: "2024-05-16T22:00:00.000Z",
    tags: ["内科学", "呼吸系统", "COPD", "临床表现"],
    isFavorite: true,
    isDeleted: false,
    createdAt: "2024-05-15T09:30:00.000Z",
    updatedAt: "2024-05-15T09:30:00.000Z"
  },
  {
    _id: "mistake-2",
    userId: mockUser.userId,
    sourceType: "manual",
    sourceTitle: "课堂笔记 · 生理学",
    subjectId: "sub-physiology",
    subjectName: "生理学",
    chapterId: "chap-circulation",
    chapterName: "血液循环",
    knowledgePointId: "kp-10",
    knowledgePointName: "心输出量影响因素",
    questionType: "single_choice",
    stem: "在静息状态下，下列哪项不属于影响心输出量的基本因素？（ ）",
    options: ["心率", "每搏输出量", "外周阻力", "血容量", "心室壁张力"],
    userAnswer: "C",
    correctAnswer: "C",
    explanation: "心输出量直接由心率和每搏输出量决定；外周阻力主要影响动脉血压和后负荷。",
    mistakeReason: "memory_confusion",
    masteryStatus: "need_review",
    reviewCount: 2,
    lastReviewedAt: "2024-05-16T18:10:00.000Z",
    nextReviewAt: "2024-05-18T22:00:00.000Z",
    tags: ["生理学", "心血管系统", "心输出量影响因素"],
    isFavorite: false,
    isDeleted: false,
    createdAt: "2024-05-13T11:20:00.000Z",
    updatedAt: "2024-05-16T18:10:00.000Z"
  },
  {
    _id: "mistake-3",
    userId: mockUser.userId,
    sourceType: "daily_review",
    sourceTitle: "今日复盘 · 病理学",
    subjectId: "sub-pathology",
    subjectName: "病理学",
    chapterId: "chap-path-cell",
    chapterName: "细胞和组织的适应、损伤与修复",
    knowledgePointId: "kp-11",
    knowledgePointName: "细胞水肿",
    questionType: "single_choice",
    stem: "细胞水肿时，主要发生变化的细胞器是（ ）",
    options: ["线粒体", "内质网", "溶酶体", "高尔基体", "核糖体"],
    userAnswer: "A",
    correctAnswer: "B",
    explanation: "细胞水肿常见于缺氧和中毒，水钠潴留使胞质疏松，内质网扩张较典型。",
    mistakeReason: "concept_unclear",
    masteryStatus: "unmastered",
    reviewCount: 0,
    lastReviewedAt: "",
    nextReviewAt: "2024-05-16T22:00:00.000Z",
    tags: ["病理学", "细胞水肿", "病理变化"],
    isFavorite: false,
    isDeleted: false,
    createdAt: "2024-05-12T20:00:00.000Z",
    updatedAt: "2024-05-12T20:00:00.000Z"
  },
  {
    _id: "mistake-4",
    userId: mockUser.userId,
    sourceType: "quiz",
    sourceTitle: "每晚小测 · 呼吸系统",
    subjectId: "sub-internal",
    subjectName: "内科学",
    chapterId: "chap-resp",
    chapterName: "呼吸系统疾病",
    knowledgePointId: "kp-1",
    knowledgePointName: "肺炎链球菌肺炎的临床表现",
    questionType: "single_choice",
    stem: "肺炎链球菌肺炎最典型的痰液特征是（ ）",
    options: ["粉红色泡沫痰", "铁锈色痰", "脓性痰", "白色黏液痰", "血性痰"],
    userAnswer: "A",
    correctAnswer: "B",
    explanation: "肺炎链球菌肺炎常见铁锈色痰，伴寒战高热和肺实变体征。",
    mistakeReason: "memory_confusion",
    masteryStatus: "need_review",
    reviewCount: 1,
    lastReviewedAt: "2024-05-15T22:20:00.000Z",
    nextReviewAt: "2024-05-17T22:00:00.000Z",
    tags: ["肺炎", "痰液", "临床表现"],
    isFavorite: true,
    isDeleted: false,
    createdAt: "2024-05-15T22:15:00.000Z",
    updatedAt: "2024-05-15T22:20:00.000Z"
  },
  {
    _id: "mistake-5",
    userId: mockUser.userId,
    sourceType: "manual",
    sourceTitle: "错题整理 · 肾脏",
    subjectId: "sub-internal",
    subjectName: "内科学",
    chapterId: "chap-renal",
    chapterName: "泌尿系统疾病",
    knowledgePointId: "kp-5",
    knowledgePointName: "肾病综合征诊断标准",
    questionType: "single_choice",
    stem: "肾病综合征诊断中最核心的实验室依据是（ ）",
    options: ["血尿", "大量蛋白尿", "高血压", "低补体血症", "管型尿"],
    userAnswer: "A",
    correctAnswer: "B",
    explanation: "大量蛋白尿是肾病综合征诊断核心，同时常伴低白蛋白血症、水肿和高脂血症。",
    mistakeReason: "knowledge_gap",
    masteryStatus: "unmastered",
    reviewCount: 0,
    nextReviewAt: "2024-05-16T22:00:00.000Z",
    tags: ["肾病综合征", "诊断标准"],
    isFavorite: false,
    isDeleted: false,
    createdAt: "2024-05-14T19:15:00.000Z",
    updatedAt: "2024-05-14T19:15:00.000Z"
  },
  {
    _id: "mistake-6",
    userId: mockUser.userId,
    sourceType: "manual",
    sourceTitle: "病例分析训练",
    subjectId: "sub-internal",
    subjectName: "内科学",
    chapterId: "chap-cardio",
    chapterName: "循环系统疾病",
    knowledgePointId: "kp-7",
    knowledgePointName: "心力衰竭临床表现",
    questionType: "single_choice",
    stem: "左心衰竭最常见的早期症状是（ ）",
    options: ["下肢水肿", "夜间阵发性呼吸困难", "肝大", "颈静脉怒张", "腹水"],
    userAnswer: "A",
    correctAnswer: "B",
    explanation: "左心衰以肺淤血表现为主，夜间阵发性呼吸困难具有提示意义。",
    mistakeReason: "misread_question",
    masteryStatus: "need_review",
    reviewCount: 1,
    tags: ["心衰", "临床表现"],
    isFavorite: false,
    isDeleted: false,
    createdAt: "2024-05-11T09:00:00.000Z",
    updatedAt: "2024-05-11T09:00:00.000Z"
  },
  {
    _id: "mistake-7",
    userId: mockUser.userId,
    sourceType: "manual",
    sourceTitle: "消化系统专题",
    subjectId: "sub-internal",
    subjectName: "内科学",
    chapterId: "chap-digestive",
    chapterName: "消化系统疾病",
    knowledgePointId: "kp-8",
    knowledgePointName: "肝硬化并发症",
    questionType: "single_choice",
    stem: "肝硬化患者出现意识障碍时，应首先考虑的并发症是（ ）",
    options: ["上消化道出血", "肝性脑病", "自发性腹膜炎", "门静脉血栓", "肝肾综合征"],
    userAnswer: "C",
    correctAnswer: "B",
    explanation: "肝硬化出现意识障碍需优先考虑肝性脑病，并寻找诱因。",
    mistakeReason: "careless",
    masteryStatus: "mastered",
    reviewCount: 3,
    tags: ["肝硬化", "并发症"],
    isFavorite: false,
    isDeleted: false,
    createdAt: "2024-05-08T20:30:00.000Z",
    updatedAt: "2024-05-16T20:30:00.000Z"
  },
  {
    _id: "mistake-8",
    userId: mockUser.userId,
    sourceType: "quiz",
    sourceTitle: "每晚小测 · 内分泌",
    subjectId: "sub-internal",
    subjectName: "内科学",
    chapterId: "chap-endo",
    chapterName: "内分泌系统疾病",
    knowledgePointId: "kp-9",
    knowledgePointName: "糖尿病并发症",
    questionType: "single_choice",
    stem: "糖尿病酮症酸中毒治疗中，最优先的处理是（ ）",
    options: ["补钾", "补液", "应用碳酸氢钠", "立即降糖至正常", "抗凝"],
    userAnswer: "A",
    correctAnswer: "B",
    explanation: "DKA 首要处理为补液，胰岛素和补钾需结合血钾与循环状态推进。",
    mistakeReason: "concept_unclear",
    masteryStatus: "need_review",
    reviewCount: 1,
    tags: ["糖尿病", "DKA"],
    isFavorite: true,
    isDeleted: false,
    createdAt: "2024-05-10T21:00:00.000Z",
    updatedAt: "2024-05-10T21:00:00.000Z"
  },
  {
    _id: "mistake-9",
    userId: mockUser.userId,
    sourceType: "manual",
    sourceTitle: "病理学模拟题",
    subjectId: "sub-pathology",
    subjectName: "病理学",
    chapterId: "chap-inflammation",
    chapterName: "炎症",
    knowledgePointId: "kp-12",
    knowledgePointName: "炎症介质",
    questionType: "single_choice",
    stem: "与发热反应密切相关的炎症介质是（ ）",
    options: ["组胺", "前列腺素", "缓激肽", "白三烯", "补体 C3a"],
    userAnswer: "A",
    correctAnswer: "B",
    explanation: "前列腺素 E2 参与体温调定点上移，是发热的重要介质。",
    mistakeReason: "memory_confusion",
    masteryStatus: "unmastered",
    reviewCount: 0,
    tags: ["炎症", "炎症介质"],
    isFavorite: false,
    isDeleted: false,
    createdAt: "2024-05-09T17:40:00.000Z",
    updatedAt: "2024-05-09T17:40:00.000Z"
  },
  {
    _id: "mistake-10",
    userId: mockUser.userId,
    sourceType: "daily_review",
    sourceTitle: "每日复盘 · 呼吸",
    subjectId: "sub-internal",
    subjectName: "内科学",
    chapterId: "chap-resp",
    chapterName: "呼吸系统疾病",
    knowledgePointId: "kp-4",
    knowledgePointName: "支气管哮喘急性发作处理",
    questionType: "single_choice",
    stem: "支气管哮喘急性发作时首选缓解药物是（ ）",
    options: ["吸入糖皮质激素", "短效 β2 受体激动剂", "茶碱缓释片", "抗生素", "镇咳药"],
    userAnswer: "A",
    correctAnswer: "B",
    explanation: "急性发作时首选吸入短效 β2 受体激动剂快速舒张支气管。",
    mistakeReason: "knowledge_gap",
    masteryStatus: "unmastered",
    reviewCount: 1,
    tags: ["哮喘", "急性发作"],
    isFavorite: false,
    isDeleted: false,
    createdAt: "2024-05-15T16:35:00.000Z",
    updatedAt: "2024-05-15T16:35:00.000Z"
  }
];

export const dailyReview: DailyReview = {
  _id: "review-2024-05-15",
  userId: mockUser.userId,
  date: "2024-05-15",
  subjectId: "sub-internal",
  subjectName: "内科学",
  chapterId: "chap-resp",
  chapterName: "呼吸系统疾病 - 肺炎",
  teacherName: "某老师",
  courseName: "西综基础强化班",
  learnedContent:
    "今天学习了肺炎的定义、分类、病原体、病理、临床表现、实验室检查、影像学特点和治疗原则。重点学习了肺炎链球菌肺炎、支原体肺炎、病毒性肺炎、真菌性肺炎。",
  unclearPoints: "对支原体肺炎和衣原体肺炎的区别、冷凝集试验意义、肺炎链球菌肺炎的并发症还不够熟悉。",
  didPractice: true,
  practiceCount: 30,
  accuracyRate: 63,
  mistakeCount: 11,
  linkedMistakeIds: ["mistake-4", "mistake-10", "mistake-1"],
  uploadedNoteIds: ["note-1", "note-2", "note-3"],
  aiSummary: "今天主要学习肺炎分类及常见病原体所致肺炎的特点，重点掌握肺炎链球菌肺炎和支原体肺炎的临床表现、实验室检查、影像学特点及治疗原则。",
  aiKeyPoints: ["肺炎链球菌肺炎常见铁锈色痰", "支原体肺炎可有冷凝集试验阳性", "重症肺炎需关注休克、呼吸衰竭等表现"],
  aiConfusingPoints: ["支原体肺炎与衣原体肺炎均可表现为刺激性干咳，但流行病学和检测线索不同", "病毒性肺炎和细菌性肺炎影像表现可重叠，需结合病原学"],
  aiMemoryTips: ["链球菌：高热寒战铁锈痰；支原体：干咳冷凝青少年。"],
  aiClinicalApplication: ["遇到高热、胸痛、铁锈色痰和肺实变体征，要优先联想到肺炎链球菌肺炎。"],
  aiReviewQuestions: [
    {
      id: "rq-1",
      questionType: "single_choice",
      stem: "下列关于肺炎链球菌肺炎的描述，错误的是（ ）",
      options: ["多见于冬春季", "痰呈铁锈色", "多伴有胸膜炎", "冷凝集试验阳性", "可引起大叶性肺炎"],
      answer: "D",
      explanation: "冷凝集试验阳性更常提示支原体肺炎。"
    },
    {
      id: "rq-2",
      questionType: "single_choice",
      stem: "支原体肺炎与肺炎链球菌肺炎最主要的鉴别点是（ ）",
      options: ["年龄", "寒战高热", "刺激性干咳", "铁锈色痰", "胸痛"],
      answer: "C",
      explanation: "支原体肺炎常表现为刺激性干咳，肺部体征可较轻。"
    }
  ],
  status: "generated",
  createdAt: "2024-05-15T08:00:00.000Z",
  updatedAt: "2024-05-15T21:00:00.000Z"
};

export const uploadedNotes: UploadedNote[] = [
  { _id: "note-1", userId: mockUser.userId, dailyReviewId: dailyReview._id, fileId: "cloud://demo/note1.jpg", fileUrl: "", fileType: "image/jpeg", originalFilename: "肺炎分类笔记.jpg", processingStatus: "completed", createdAt: "2024-05-15T19:00:00.000Z" },
  { _id: "note-2", userId: mockUser.userId, dailyReviewId: dailyReview._id, fileId: "cloud://demo/note2.png", fileUrl: "", fileType: "image/png", originalFilename: "肺炎病原体总结.png", processingStatus: "processing", createdAt: "2024-05-15T19:10:00.000Z" },
  { _id: "note-3", userId: mockUser.userId, dailyReviewId: dailyReview._id, fileId: "cloud://demo/note3.pdf", fileUrl: "", fileType: "application/pdf", originalFilename: "支原体肺炎对比表.pdf", processingStatus: "pending", createdAt: "2024-05-15T19:20:00.000Z" }
];

export const quiz: ReviewQuiz = {
  _id: "quiz-2024-05-15",
  userId: mockUser.userId,
  date: "2024-05-15",
  title: "22:00 呼吸系统小测",
  status: "in_progress",
  totalQuestions: 10,
  estimatedMinutes: 20,
  aiGenerationReason: "根据今日肺炎复盘、COPD 与哮喘错题，为你生成 10 道巩固题。",
  coveredKnowledgePoints: ["肺炎链球菌肺炎的临床表现", "支原体肺炎的特点", "COPD 诊断标准", "支气管哮喘急性发作处理"],
  questions: Array.from({ length: 10 }).map((_, index) => {
    const stems = [
      "肺炎链球菌肺炎最典型的痰液特征是（ ）",
      "支原体肺炎常见的临床特点是（ ）",
      "COPD 诊断最关键的检查是（ ）",
      "哮喘急性发作首选缓解药物是（ ）",
      "肺炎链球菌肺炎常见的热型特点是（ ）"
    ];
    const answers = ["B", "C", "D", "B", "A"];
    return {
      _id: `quiz-q-${index + 1}`,
      quizId: "quiz-2024-05-15",
      subjectId: "sub-internal",
      subjectName: "内科学",
      chapterId: "chap-resp",
      chapterName: "呼吸系统疾病",
      knowledgePointId: `kp-${(index % 4) + 1}`,
      knowledgePointName: ["肺炎链球菌肺炎的临床表现", "支原体肺炎的特点", "COPD 诊断标准", "支气管哮喘急性发作处理"][index % 4],
      questionType: "single_choice" as const,
      stem: stems[index % stems.length],
      options: ["A. 粉红色泡沫痰", "B. 铁锈色痰", "C. 脓性痰", "D. 白色黏液痰", "E. 血性痰"],
      correctAnswer: answers[index % answers.length],
      explanation: "本题考查呼吸系统高频考点。答题后应把表现、病原体、检查和治疗原则放在同一张对比表中记忆。",
      difficulty: index > 6 ? "hard" : index > 2 ? "medium" : "easy",
      orderIndex: index + 1
    };
  })
};

export const dashboardOverview: DashboardOverview = {
  stats: {
    reviewStatus: "已完成",
    newMistakes: 8,
    pendingQuizQuestions: 10,
    studyHours: 3.5,
    streakDays: 23
  },
  mastery: [
    { name: "已掌握", value: 68, count: 136, color: "#45c486" },
    { name: "基本掌握", value: 20, count: 40, color: "#4d83f6" },
    { name: "未掌握", value: 12, count: 24, color: "#ffa64d" }
  ],
  weakChapters: [
    { chapter: "肾小球疾病", subject: "内科学 · 泌尿系统", accuracy: 42 },
    { chapter: "慢性阻塞性肺疾病", subject: "内科学 · 呼吸系统", accuracy: 48 },
    { chapter: "心力衰竭", subject: "内科学 · 心血管系统", accuracy: 53 },
    { chapter: "肝硬化", subject: "内科学 · 消化系统", accuracy: 58 },
    { chapter: "糖尿病并发症", subject: "内科学 · 内分泌系统", accuracy: 62 }
  ],
  mistakeReasons: [
    { name: "概念不清", value: 40, color: "#a970f2" },
    { name: "记忆混淆", value: 27, color: "#6b9dfb" },
    { name: "审题错误", value: 15, color: "#ffc45a" },
    { name: "粗心大意", value: 10, color: "#ff7a66" },
    { name: "计算错误", value: 8, color: "#ffa45f" }
  ],
  latestMistakes: mistakes.slice(0, 3),
  nightlyQuizPreview: {
    focus: ["肾小球疾病相关考点", "肾病综合征诊断标准", "急性肾炎与慢性肾炎鉴别", "蛋白尿机制"],
    totalQuestions: 10,
    estimatedMinutes: 20,
    type: "综合题型"
  }
};

export const reportSummary: ReportSummary = {
  stats: [
    { label: "学习时长", value: "58.6 小时", sub: "日均 2.35 小时", tone: "blue" },
    { label: "学习天数", value: "24 天", sub: "超过 78% 的同学", tone: "purple" },
    { label: "新增错题", value: "86 道", sub: "日均 2.9 道", tone: "orange" },
    { label: "完成小测", value: "28 次", sub: "正确率 73%", tone: "green" },
    { label: "掌握知识点", value: "46 个", sub: "掌握率 68%", tone: "purple" },
    { label: "连续学习", value: "18 天", sub: "再接再厉", tone: "amber" }
  ],
  subjectMastery: [
    { subject: "生理学", mastery: 72, average: 63, change: 8 },
    { subject: "生物化学", mastery: 65, average: 58, change: 5 },
    { subject: "病理学", mastery: 61, average: 57, change: -2 },
    { subject: "内科学", mastery: 70, average: 62, change: 6 },
    { subject: "外科学", mastery: 58, average: 55, change: 3 }
  ],
  mistakeTrend: Array.from({ length: 31 }).map((_, index) => ({
    date: `05-${String(index + 1).padStart(2, "0")}`,
    mistakes: [5, 9, 6, 7, 2, 4, 6, 5, 7, 9, 7, 2, 1, 2, 8, 3, 3, 5, 3, 9, 8, 5, 3, 8, 6, 4, 5, 11, 2, 6, 4][index],
    accuracy: [80, 80, 66, 62, 58, 57, 49, 68, 78, 73, 64, 57, 56, 62, 53, 58, 67, 82, 74, 73, 62, 64, 78, 68, 76, 63, 72, 81, 73, 75, 70][index]
  })),
  reasonDistribution: [
    { name: "概念不清", value: 109, color: "#a970f2" },
    { name: "记忆混淆", value: 69, color: "#6b9dfb" },
    { name: "审题错误", value: 53, color: "#ffc45a" },
    { name: "粗心大意", value: 44, color: "#ff7a66" },
    { name: "知识点遗忘", value: 25, color: "#ff9f6e" },
    { name: "其他", value: 12, color: "#c8c6ff" }
  ],
  weakChapters: [
    { chapter: "肺炎链球菌肺炎", errorRate: 82 },
    { chapter: "慢性阻塞性肺疾病", errorRate: 78 },
    { chapter: "肾病综合征", errorRate: 72 },
    { chapter: "急性肾小球肾炎", errorRate: 68 },
    { chapter: "心力衰竭", errorRate: 66 },
    { chapter: "糖尿病", errorRate: 64 },
    { chapter: "支气管哮喘", errorRate: 62 },
    { chapter: "贫血", errorRate: 60 },
    { chapter: "肝硬化", errorRate: 58 },
    { chapter: "甲状腺功能亢进", errorRate: 55 }
  ],
  knowledgeStatus: [
    { name: "已掌握", value: 286, color: "#45c486" },
    { name: "初步掌握", value: 218, color: "#4d83f6" },
    { name: "未掌握", value: 136, color: "#ff9f59" },
    { name: "不熟悉", value: 32, color: "#ff7a66" }
  ],
  heatmap: ["周一", "周二", "周三", "周四", "周五", "周六", "周日"].map((day, row) => ({
    day,
    hours: Array.from({ length: 24 }).map((_, hour) => Math.max(0, Math.round((hour > 8 && hour < 23 ? (hour - 8) / 2 : 0) + ((row + hour) % 4) - 3)))
  })),
  achievements: [
    { title: "坚持之星", value: "18 天", description: "连续学习", tone: "blue" },
    { title: "勤学之星", value: "58.6 小时", description: "本月学习", tone: "orange" },
    { title: "进步之星", value: "12%", description: "正确率提升", tone: "amber" },
    { title: "刷题达人", value: "28 次", description: "完成小测", tone: "purple" }
  ],
  aiAdvice: [
    "内科学的掌握率较低，建议加强肾内科和呼吸内科的学习。",
    "概念不清是你最主要的错因，建议复盘时多总结概念框架。",
    "肺炎链球菌肺炎错误率偏高，建议重点复习相关知识点并多做变式题。",
    "你的学习时段集中在晚上，可尝试在上午安排记忆类内容。"
  ]
};

export const plans = [
  { id: "plan-1", title: "22:00 每晚小测", time: "今日 22:00", status: "进行中", detail: "呼吸系统 + 错题复习" },
  { id: "plan-2", title: "明日复习肺炎并发症", time: "明日 08:30", status: "待完成", detail: "整理支原体肺炎对比表" },
  { id: "plan-3", title: "错题二刷", time: "明日 20:30", status: "待完成", detail: "COPD、肾病综合征、心衰" }
];
