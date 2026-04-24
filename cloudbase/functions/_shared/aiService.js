function generateDailyReview(input = {}) {
  const subject = input.subjectName || "内科学";
  const chapter = input.chapterName || "呼吸系统疾病";
  return {
    aiSummary: `今天围绕${subject} - ${chapter}进行了系统学习，建议用“定义-分类-临床表现-检查-治疗原则”的框架复盘。`,
    aiKeyPoints: [
      "肺炎链球菌肺炎常见寒战高热、胸痛、铁锈色痰和肺实变体征",
      "支原体肺炎可表现为刺激性干咳，肺部体征相对较轻",
      "重症肺炎需要关注休克、呼吸衰竭和意识改变等危险信号"
    ],
    aiConfusingPoints: [
      "支原体肺炎与衣原体肺炎均可有干咳，但人群、病原学检测和治疗线索不同",
      "病毒性肺炎和细菌性肺炎影像可重叠，需要结合病原学和炎症指标"
    ],
    aiMemoryTips: [
      "链球菌：高热胸痛铁锈痰；支原体：干咳体征轻、冷凝可阳。"
    ],
    aiClinicalApplication: [
      "遇到高热、寒战、铁锈色痰和肺实变体征时，优先联想到肺炎链球菌肺炎。"
    ],
    aiReviewQuestions: [
      {
        id: "ai-rq-1",
        questionType: "single_choice",
        stem: "下列关于肺炎链球菌肺炎的描述，错误的是（ ）",
        options: ["A. 可见铁锈色痰", "B. 可有肺实变体征", "C. 冷凝集试验常阳性", "D. 可伴胸痛", "E. 多急性起病"],
        answer: "C",
        explanation: "冷凝集试验阳性更常提示支原体肺炎。"
      },
      {
        id: "ai-rq-2",
        questionType: "true_false",
        stem: "支原体肺炎可表现为刺激性干咳，肺部体征可较轻。",
        answer: "正确",
        explanation: "该表述符合支原体肺炎常见特点。"
      }
    ]
  };
}

function generateReviewQuiz(input = {}) {
  const focus = input.coveredKnowledgePoints || ["肺炎链球菌肺炎的临床表现", "COPD 诊断标准", "支气管哮喘急性发作处理"];
  return Array.from({ length: 10 }).map((_, index) => ({
    subjectId: "sub-internal",
    subjectName: "内科学",
    chapterId: "chap-resp",
    chapterName: "呼吸系统疾病",
    knowledgePointId: `kp-${(index % 3) + 1}`,
    knowledgePointName: focus[index % focus.length],
    questionType: "single_choice",
    stem: `${focus[index % focus.length]}相关考点的原创模拟题 ${index + 1}：下列说法正确的是（ ）`,
    options: ["A. 选项一", "B. 选项二", "C. 选项三", "D. 选项四", "E. 选项五"],
    correctAnswer: ["A", "B", "C", "D", "E"][index % 5],
    explanation: "该题用于检查复盘内容与错题考点的迁移掌握。",
    difficulty: index > 6 ? "hard" : index > 2 ? "medium" : "easy",
    orderIndex: index + 1
  }));
}

function explainMistake(input = {}) {
  return {
    explanation: input.explanation || "先定位题干关键词，再把选项逐项与考点定义核对。",
    reasonAnalysis: "本题主要暴露概念边界不清或记忆混淆。",
    relatedKnowledgePoints: [input.knowledgePointName || "相关知识点"],
    reviewAdvice: "建议将该知识点整理成对比表，并在 24 小时内完成一次变式题。"
  };
}

function generateSimilarQuestion(input = {}) {
  const mistake = input.mistake || {};
  return {
    stem: `围绕「${mistake.knowledgePointName || "同一考点"}」生成的变式题：下列说法正确的是（ ）`,
    options: mistake.options || ["A. 选项一", "B. 选项二", "C. 选项三", "D. 选项四", "E. 选项五"],
    correctAnswer: mistake.correctAnswer || "B",
    explanation: "这是同考点迁移题，用于确认是否真正掌握。"
  };
}

function generateStudyAdvice() {
  return [
    "内科学的呼吸和泌尿系统仍是薄弱区域，建议优先复习高频错题。",
    "概念不清占比较高，复盘时请先写出定义和鉴别点，再做题。",
    "每晚小测后把错误题目加入动态错题本，第二天上午完成一次快速回顾。"
  ];
}

module.exports = {
  generateDailyReview,
  generateReviewQuiz,
  explainMistake,
  generateSimilarQuestion,
  generateStudyAdvice
};
