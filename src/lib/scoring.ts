import type { Answer, CategoryKey, CategoryScores, Scenario } from "@/types";
import { QUESTIONS } from "@/data";

export function calculateScores(answers: Answer[]): CategoryScores {
  const scores: CategoryScores = {
    CP_TN: 0,
    CP_XH: 0,
    CA: 0,
    SV: 0,
    SC: 0,
    SO: 0,
  };

  answers.forEach((answer) => {
    const question = QUESTIONS.find((q) => q.id === answer.questionId);
    if (question) {
      scores[question.category] += answer.value;
    }
  });

  return scores;
}

export function getScenario(scores: CategoryScores): Scenario {
  const { CP_TN, CP_XH, CA, SC, SO } = scores;

  if (
    (CP_TN >= 16 || CP_XH >= 16) &&
    CA >= 20 &&
    Math.abs(CP_TN - CP_XH) >= 6 &&
    SO <= 12
  ) {
    return {
      title: "Kịch bản Lý tưởng",
      description:
        "Em có định hướng rõ ràng và thiên hướng tự nhiên mạnh mẽ. Hãy tự tin theo đuổi đam mê của mình!",
      color: "bg-green-500",
    };
  }

  if (
    (CP_TN >= 16 || CP_XH >= 16) &&
    Math.abs(CP_TN - CP_XH) >= 6 &&
    CA >= 15 &&
    SC <= 12
  ) {
    return {
      title: "Theo đuổi đam mê",
      description:
        "Em có năng lực và sự đam mê rõ ràng. Đừng quá lo lắng về chiến lược điểm số. Hãy tập trung vào những gì em yêu thích!",
      color: "bg-blue-500",
    };
  }

  if (Math.abs(CP_TN - CP_XH) <= 5 && CA >= 12 && SC >= 10 && SO <= 15) {
    return {
      title: "Cân bằng và Linh hoạt",
      description:
        "Em có năng lực đa dạng và cân bằng. Hãy khám phá thêm nhiều lĩnh vực để tìm ra con đường phù hợp nhất!",
      color: "bg-yellow-500",
    };
  }

  if (SC >= 15 && CA >= 10 && (CP_TN >= 12 || CP_XH >= 12)) {
    return {
      title: "Thực tế",
      description:
        "Em đang cân nhắc kỹ giữa năng lực và cơ hội. Đây là cách tiếp cận hợp lý, nhưng đừng quên lắng nghe trái tim mình!",
      color: "bg-orange-500",
    };
  }

  if (SO >= 16 || CA <= 10 || (CP_TN <= 10 && CP_XH <= 10)) {
    return {
      title: "Cảnh báo: HÃY DỪNG LẠI VÀ SUY NGHĨ LẠI!",
      description:
        "Em đang chịu áp lực lớn từ bên ngoài hoặc chưa thực sự hiểu rõ bản thân. Hãy dành thời gian suy nghĩ kỹ hơn và trao đổi với thầy cô, gia đình!",
      color: "bg-red-500",
    };
  }

  return {
    title: "Cân bằng và Linh hoạt",
    description:
      "Em đang trong quá trình tìm hiểu bản thân. Hãy tiếp tục khám phá và trải nghiệm để tìm ra con đường phù hợp!",
    color: "bg-blue-400",
  };
}

export function getInterpretation(category: CategoryKey, score: number): string {
  switch (category) {
    case "CP_TN":
      if (score >= 16)
        return "Em có thiên hướng mạnh mẽ với Tư duy Tự nhiên (Toán, Lý, Hóa, Sinh). Các khối A, B sẽ rất phù hợp với em.";
      if (score >= 12)
        return "Em có năng lực tốt với các môn Tự nhiên. Hãy cân nhắc các khối A, B hoặc D kết hợp.";
      return "Các môn Tự nhiên có thể chưa phải là thế mạnh của em. Hãy xem xét các khối C, D hoặc năng khiếu.";

    case "CP_XH":
      if (score >= 16)
        return "Em có thiên hướng rõ ràng với Xã hội & Nghệ thuật. Các khối C, D, H, M, N sẽ phù hợp với em.";
      if (score >= 12)
        return "Em có năng lực tốt với các môn Xã hội. Hãy cân nhắc các khối C, D.";
      return "Các môn Xã hội có thể chưa phải là điểm mạnh của em. Hãy xem xét các khối A, B.";

    case "CA":
      if (score >= 20)
        return "Em có tầm nhìn nghề nghiệp rất rõ ràng! Điều này sẽ giúp em tự tin trong quyết định chọn môn.";
      if (score >= 15)
        return "Em đã có ý tưởng tốt về tương lai. Hãy tiếp tục tìm hiểu sâu hơn về ngành nghề mình muốn theo đuổi.";
      return "Em nên dành thời gian tìm hiểu thêm về các ngành nghề và yêu cầu đầu vào. Hãy nói chuyện với anh chị khóa trên hoặc tham gia các ngày hội tư vấn.";

    case "SV":
      if (score >= 18)
        return "Em hiểu rõ giá trị xã hội và xu hướng nghề nghiệp. Điều này giúp em đưa ra quyết định thông minh.";
      if (score >= 14)
        return "Em có nhận thức tốt về xu hướng xã hội. Hãy kết hợp với năng lực cá nhân để chọn môn.";
      return "Hãy tìm hiểu thêm về xu hướng phát triển của các ngành nghề trong tương lai.";

    case "SC":
      if (score >= 16)
        return "Em đang rất quan tâm đến chiến lược điểm số. Đây là điều tốt, nhưng đừng quên cân nhắc đam mê và năng lực thực sự của mình.";
      if (score >= 12)
        return "Em có sự cân bằng giữa chiến lược và đam mê. Hãy chọn những môn vừa em giỏi, vừa em thích.";
      return "Em không quá lo lắng về điểm số. Hãy tập trung vào việc phát triển năng lực thực sự!";

    case "SO":
      if (score >= 16)
        return "⚠️ Em đang chịu áp lực lớn từ bên ngoài! Hãy dành thời gian lắng nghe bản thân mình. Đây là quyết định của EM, không phải của người khác.";
      if (score >= 12)
        return "Ý kiến từ gia đình và thầy cô rất quan trọng, nhưng đừng để chúng chi phối hoàn toàn quyết định của em.";
      return "Em khá độc lập trong việc ra quyết định. Tuy nhiên, đừng ngại tham khảo ý kiến từ những người có kinh nghiệm!";

    default:
      return "";
  }
}

export function getSuggestedBlocks(scores: CategoryScores): string[] {
  const { CP_TN, CP_XH, CA, SC } = scores;
  const blocks: string[] = [];

  if (CP_TN > CP_XH + 5) {
    blocks.push("A", "B");
    if (CA >= 15) blocks.push("D");
  } else if (CP_XH > CP_TN + 5) {
    blocks.push("C", "D");
    if (CP_XH >= 16) blocks.push("H", "M");
  } else {
    blocks.push("D", "A", "C");
  }

  if (SC >= 15 && !blocks.includes("D")) {
    blocks.push("D");
  }

  return blocks.slice(0, 2);
}

export function sumRange(answers: Answer[], start: number, end: number): number {
  return answers
    .filter((a) => a.questionId >= start && a.questionId <= end)
    .reduce((sum, a) => sum + a.value, 0);
}
