export type Category = 'CP_TN' | 'CP_XH' | 'CA' | 'SV' | 'SC' | 'SO';

export interface Question {
  id: number;
  text: string;
  category: Category;
  pillar: string;
  group: string;
}

export interface ScaleOption {
  value: number;
  label: string;
}

export const SCALE_OPTIONS: ScaleOption[] = [
  { value: 1, label: 'Hoàn toàn không đúng/không quan trọng' },
  { value: 2, label: 'Không đúng/không quan trọng' },
  { value: 3, label: 'Bình thường/Phân vân' },
  { value: 4, label: 'Đúng/Quan trọng' },
  { value: 5, label: 'Hoàn toàn đúng/Rất quan trọng' },
];

export const QUESTIONS: Question[] = [
  {
    id: 1,
    text: 'Em cảm thấy hào hứng và tò mò khi học những môn học thuộc khối Khoa học Tự nhiên (Toán, Lý, Hóa, Sinh).',
    category: 'CP_TN',
    pillar: 'Trụ cột 1: Con người và năng lực của em',
    group: 'Nhóm Tư duy Tự nhiên',
  },
  {
    id: 2,
    text: 'Em tự tin rằng mình có khả năng tư duy logic, tính toán và giải quyết vấn đề tốt.',
    category: 'CP_TN',
    pillar: 'Trụ cột 1: Con người và năng lực của em',
    group: 'Nhóm Tư duy Tự nhiên',
  },
  {
    id: 3,
    text: 'Khi gặp bài tập khó của các môn Tự nhiên, em cảm thấy có động lực tìm cách giải hơn là bỏ cuộc.',
    category: 'CP_TN',
    pillar: 'Trụ cột 1: Con người và năng lực của em',
    group: 'Nhóm Tư duy Tự nhiên',
  },
  {
    id: 4,
    text: 'Em thấy hứng thú với các thí nghiệm, khám phá khoa học kỹ thuật và công nghệ mới.',
    category: 'CP_TN',
    pillar: 'Trụ cột 1: Con người và năng lực của em',
    group: 'Nhóm Tư duy Tự nhiên',
  },
  {
    id: 5,
    text: 'Em cảm thấy hứng thú và dễ dàng tiếp thu các môn Khoa học Xã hội (Văn, Sử, Địa, Giáo dục Công dân).',
    category: 'CP_XH',
    pillar: 'Trụ cột 1: Con người và năng lực của em',
    group: 'Nhóm Tư duy Xã hội và Nghệ thuật',
  },
  {
    id: 6,
    text: 'Em có khả năng ghi nhớ, phân tích các sự kiện, số liệu và diễn đạt ý tưởng bằng ngôn ngữ tốt.',
    category: 'CP_XH',
    pillar: 'Trụ cột 1: Con người và năng lực của em',
    group: 'Nhóm Tư duy Xã hội và Nghệ thuật',
  },
  {
    id: 7,
    text: 'Em thấy mình có năng khiếu hoặc sự nhạy cảm với các môn Nghệ thuật (Âm nhạc, Mỹ thuật).',
    category: 'CP_XH',
    pillar: 'Trụ cột 1: Con người và năng lực của em',
    group: 'Nhóm Tư duy Xã hội và Nghệ thuật',
  },
  {
    id: 8,
    text: 'Em thích các hoạt động giao tiếp, làm việc nhóm và tìm hiểu về con người, xã hội.',
    category: 'CP_XH',
    pillar: 'Trụ cột 1: Con người và năng lực của em',
    group: 'Nhóm Tư duy Xã hội và Nghệ thuật',
  },
  {
    id: 9,
    text: 'Em đã có một vài ý tưởng về nghề nghiệp em muốn theo đuổi trong tương lai.',
    category: 'CA',
    pillar: 'Trụ cột 2: Tầm nhìn tương lai của em',
    group: 'Định hướng nghề nghiệp',
  },
  {
    id: 10,
    text: 'Em đã tìm hiểu và biết rằng những nghề nghiệp em thích thường yêu cầu kiến thức từ các môn học cụ thể (Ví dụ: Bác sĩ cần Hóa-Sinh; Nhà báo cần Văn-Sử).',
    category: 'CA',
    pillar: 'Trụ cột 2: Tầm nhìn tương lai của em',
    group: 'Định hướng nghề nghiệp',
  },
  {
    id: 11,
    text: 'Em tin rằng việc chọn đúng tổ hợp môn sẽ mở ra nhiều cơ hội tốt hơn cho con đường Đại học/sau Đại học của em.',
    category: 'CA',
    pillar: 'Trụ cột 2: Tầm nhìn tương lai của em',
    group: 'Định hướng nghề nghiệp',
  },
  {
    id: 12,
    text: 'Em sẵn sàng chọn một tổ hợp môn "khó" hơn nếu nó thực sự phù hợp với ngành nghề em mơ ước.',
    category: 'CA',
    pillar: 'Trụ cột 2: Tầm nhìn tương lai của em',
    group: 'Định hướng nghề nghiệp',
  },
  {
    id: 13,
    text: 'Em hiểu rõ sự khác biệt giữa các nhóm ngành (Kỹ thuật, Y học, Kinh tế, Xã hội, Nghệ thuật) và môn học nào là nền tảng cho từng nhóm.',
    category: 'CA',
    pillar: 'Trụ cột 2: Tầm nhìn tương lai của em',
    group: 'Định hướng nghề nghiệp',
  },
  {
    id: 14,
    text: 'Em cho rằng những môn học như Công nghệ, Tin học là rất quan trọng trong thời đại số.',
    category: 'SV',
    pillar: 'Trụ cột 3: Giá trị và xu hướng xã hội',
    group: 'Giá trị xã hội',
  },
  {
    id: 15,
    text: 'Em biết rằng một số ngành học "hot" hoặc có thu nhập cao hiện nay có liên quan đến tổ hợp môn cụ thể.',
    category: 'SV',
    pillar: 'Trụ cột 3: Giá trị và xu hướng xã hội',
    group: 'Giá trị xã hội',
  },
  {
    id: 16,
    text: 'Em tin rằng việc giỏi các môn Khoa học Tự nhiên sẽ mang lại nhiều lựa chọn nghề nghiệp ổn định trong tương lai.',
    category: 'SV',
    pillar: 'Trụ cột 3: Giá trị và xu hướng xã hội',
    group: 'Giá trị xã hội',
  },
  {
    id: 17,
    text: 'Em nhận thấy các môn Kinh tế và Pháp luật, Địa lý ngày càng trở nên quan trọng đối với sự phát triển của đất nước.',
    category: 'SV',
    pillar: 'Trụ cột 3: Giá trị và xu hướng xã hội',
    group: 'Giá trị xã hội',
  },
  {
    id: 18,
    text: 'Em nghĩ rằng kiến thức từ tổ hợp môn em chọn sẽ hữu ích và ứng dụng được trong cuộc sống thực tế.',
    category: 'SV',
    pillar: 'Trụ cột 3: Giá trị và xu hướng xã hội',
    group: 'Giá trị xã hội',
  },
  {
    id: 19,
    text: 'Một trong những tiêu chí quan trọng khi em chọn môn là "môn đó có dễ đạt điểm cao không?".',
    category: 'SC',
    pillar: 'Trụ cột 4: Chiến lược học tập',
    group: 'Cơ hội ghi điểm',
  },
  {
    id: 20,
    text: 'Em sẵn sàng chọn một môn học mà em không quá thích nếu em biết mình có năng lực và dễ dàng đạt điểm tốt ở môn đó.',
    category: 'SC',
    pillar: 'Trụ cột 4: Chiến lược học tập',
    group: 'Cơ hội ghi điểm',
  },
  {
    id: 21,
    text: 'Em nghĩ rằng chọn những môn "dễ học" sẽ giúp em có nhiều thời gian hơn để tập trung vào các môn học khác.',
    category: 'SC',
    pillar: 'Trụ cột 4: Chiến lược học tập',
    group: 'Cơ hội ghi điểm',
  },
  {
    id: 22,
    text: 'Em lo lắng rằng nếu chọn những môn mình yêu thích nhưng "khó", điểm số của em sẽ bị kéo xuống.',
    category: 'SC',
    pillar: 'Trụ cột 4: Chiến lược học tập',
    group: 'Cơ hội ghi điểm',
  },
  {
    id: 23,
    text: 'Ý kiến và mong muốn của bố mẹ/người thân có ảnh hưởng lớn đến quyết định chọn môn của em.',
    category: 'SO',
    pillar: 'Trụ cột 5: Môi trường và tác động ngoại cảnh',
    group: 'Ảnh hưởng xã hội',
  },
  {
    id: 24,
    text: 'Em cảm thấy áp lực phải chọn những môn học được xem là "danh giá" hoặc "xịn sò".',
    category: 'SO',
    pillar: 'Trụ cột 5: Môi trường và tác động ngoại cảnh',
    group: 'Ảnh hưởng xã hội',
  },
  {
    id: 25,
    text: 'Em có xu hướng muốn chọn cùng tổ hợp môn với nhóm bạn thân của mình.',
    category: 'SO',
    pillar: 'Trụ cột 5: Môi trường và tác động ngoại cảnh',
    group: 'Ảnh hưởng xã hội',
  },
  {
    id: 26,
    text: 'Lời khuyên từ thầy cô (chủ nhiệm, giáo viên bộ môn) là rất quan trọng với em.',
    category: 'SO',
    pillar: 'Trụ cột 5: Môi trường và tác động ngoại cảnh',
    group: 'Ảnh hưởng xã hội',
  },
  {
    id: 27,
    text: 'Em cảm thấy áp lực khi phải tự mình đưa ra quyết định cuối cùng.',
    category: 'SO',
    pillar: 'Trụ cột 5: Môi trường và tác động ngoại cảnh',
    group: 'Ảnh hưởng xã hội',
  },
];

export const CATEGORY_LABELS: Record<Category, string> = {
  CP_TN: 'Tư duy Tự nhiên',
  CP_XH: 'Tư duy Xã hội & Nghệ thuật',
  CA: 'Định hướng nghề nghiệp',
  SV: 'Giá trị xã hội',
  SC: 'Chiến lược điểm số',
  SO: 'Ảnh hưởng ngoại cảnh',
};

/** Group questions into sections by category (6 parts) */
export function getSections() {
  const order: Category[] = ['CP_TN', 'CP_XH', 'CA', 'SV', 'SC', 'SO'];
  return order.map((category) => {
    const questions = QUESTIONS.filter((q) => q.category === category);
    return {
      category,
      pillar: questions[0].pillar,
      group: questions[0].group,
      questions,
    };
  });
}
