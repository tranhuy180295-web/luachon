export type ElectiveSubjectId =
  | "physics"
  | "chemistry"
  | "biology"
  | "geography"
  | "civic"
  | "informatics"
  | "technology"
  | "music"
  | "art";

export interface ElectiveSubject {
  id: ElectiveSubjectId;
  name: string;
  shortName: string;
  /** Keywords used to match against CAREER_BLOCKS combination strings */
  keywords: string[];
  accent: string;
}

export const MANDATORY_SUBJECTS = [
  "Toán học",
  "Ngữ văn",
  "Ngoại ngữ 1",
  "Lịch sử",
  "Giáo dục thể chất",
  "Giáo dục quốc phòng và an ninh",
  "Hoạt động trải nghiệm, hướng nghiệp",
  "Nội dung giáo dục của địa phương",
] as const;

export const ELECTIVE_SUBJECTS: ElectiveSubject[] = [
  {
    id: "physics",
    name: "Vật lí",
    shortName: "Lý",
    keywords: ["vật lý", "vật lí", "lý"],
    accent: "lime",
  },
  {
    id: "chemistry",
    name: "Hóa học",
    shortName: "Hóa",
    keywords: ["hóa học", "hóa"],
    accent: "coral",
  },
  {
    id: "biology",
    name: "Sinh học",
    shortName: "Sinh",
    keywords: ["sinh học", "sinh"],
    accent: "lime",
  },
  {
    id: "geography",
    name: "Địa lí",
    shortName: "Địa",
    keywords: ["địa lý", "địa lí", "địa"],
    accent: "coral",
  },
  {
    id: "civic",
    name: "GD Kinh tế & Pháp luật",
    shortName: "GDKT&PL",
    keywords: ["giáo dục công dân", "gdcd", "kinh tế", "pháp luật"],
    accent: "lime",
  },
  {
    id: "informatics",
    name: "Tin học",
    shortName: "Tin",
    keywords: ["tin học", "tin"],
    accent: "coral",
  },
  {
    id: "technology",
    name: "Công nghệ",
    shortName: "CN",
    keywords: ["công nghệ"],
    accent: "lime",
  },
  {
    id: "music",
    name: "Âm nhạc",
    shortName: "Nhạc",
    keywords: ["âm nhạc", "thanh nhạc", "hát", "đọc diễn cảm"],
    accent: "coral",
  },
  {
    id: "art",
    name: "Mĩ thuật",
    shortName: "Vẽ",
    keywords: ["mỹ thuật", "mĩ thuật", "vẽ", "năng khiếu vẽ"],
    accent: "lime",
  },
];

export interface Grade10Group {
  id: number;
  subjects: ElectiveSubjectId[];
  direction: string;
}

export const GRADE10_GROUPS: Grade10Group[] = [
  {
    id: 1,
    subjects: ["physics", "chemistry", "biology", "informatics"],
    direction:
      "Chuyên sâu Khoa học Tự nhiên và Công nghệ. Chuẩn bị cho ngành Công nghệ, Y Dược, Kỹ thuật.",
  },
  {
    id: 2,
    subjects: ["physics", "chemistry", "geography", "informatics"],
    direction:
      "Kỹ thuật ứng dụng kết hợp Địa lý kinh tế, Logistics.",
  },
  {
    id: 3,
    subjects: ["physics", "biology", "geography", "informatics"],
    direction:
      "Khoa học Môi trường, Nông lâm nghiệp thế hệ số.",
  },
  {
    id: 4,
    subjects: ["physics", "chemistry", "informatics", "technology"],
    direction:
      "Công nghệ thông tin, Thiết kế kỹ thuật và tự động hóa công nghiệp.",
  },
  {
    id: 5,
    subjects: ["chemistry", "biology", "geography", "technology"],
    direction:
      "Nông nghiệp sinh học, Quản lý tài nguyên, Công nghệ thực phẩm.",
  },
  {
    id: 6,
    subjects: ["biology", "geography", "technology", "civic"],
    direction:
      "Kinh tế nông lâm, Quản trị môi trường, Khoa học Xã hội đa ngành.",
  },
  {
    id: 7,
    subjects: ["physics", "geography", "informatics", "technology"],
    direction:
      "Quy hoạch đô thị, Quản trị hệ thống thông tin địa lý (GIS).",
  },
  {
    id: 8,
    subjects: ["chemistry", "geography", "technology", "civic"],
    direction:
      "Thương mại hóa chất, Địa lý kinh tế và Phát triển bền vững.",
  },
];

export interface CareerMapLane {
  id: string;
  title: string;
  blocks: string;
  subjectHint: string;
  careers: string[];
}

export const CAREER_MAP_LANES: CareerMapLane[] = [
  {
    id: "tech",
    title: "Kỹ thuật – Công nghệ – Kinh doanh",
    blocks: "A, A1, D",
    subjectHint: "Vật lí, Hóa học, Tin học, Công nghệ",
    careers: [
      "Khoa học dữ liệu",
      "Trí tuệ nhân tạo",
      "Marketing",
      "Tài chính ngân hàng",
      "Tự động hóa",
    ],
  },
  {
    id: "health",
    title: "Y Dược – Sinh học – Nông nghiệp",
    blocks: "B",
    subjectHint: "Hóa học, Sinh học",
    careers: [
      "Y Đa khoa",
      "Dược học",
      "Công nghệ sinh học",
      "Công nghệ thực phẩm",
      "Y khoa dự phòng",
    ],
  },
  {
    id: "social",
    title: "Xã hội – Nhân văn – Pháp luật",
    blocks: "C",
    subjectHint: "Địa lí, GD Kinh tế & Pháp luật, Lịch sử",
    careers: [
      "Luật dân sự & thương mại",
      "Truyền thông & Báo chí",
      "Tâm lý học",
      "Quản trị dịch vụ du lịch",
      "Ngoại giao",
    ],
  },
  {
    id: "arts",
    title: "Kiến trúc – Mỹ thuật – Năng khiếu",
    blocks: "H, V, S, M",
    subjectHint: "Mĩ thuật, Âm nhạc, Vật lí, Toán",
    careers: [
      "Kiến trúc cảnh quan",
      "Thiết kế nội thất",
      "Thiết kế đồ họa",
      "Sư phạm âm nhạc",
      "Sản xuất điện ảnh",
    ],
  },
];

/** Suggested career clusters keyed by elective subject id */
export const SUBJECT_CAREER_HINTS: Record<ElectiveSubjectId, string[]> = {
  physics: ["Kỹ thuật", "CNTT", "Tự động hóa", "Kiến trúc"],
  chemistry: ["Y Dược", "Hóa công nghiệp", "Thực phẩm", "Môi trường"],
  biology: ["Y khoa", "Công nghệ sinh học", "Nông lâm", "Thú y"],
  geography: ["Du lịch", "Logistics", "Quy hoạch", "Môi trường"],
  civic: ["Luật", "Kinh tế", "Quản trị", "Công tác xã hội"],
  informatics: ["CNTT", "AI", "Khoa học dữ liệu", "An ninh mạng"],
  technology: ["Công nghệ kỹ thuật", "Tự động hóa", "Thiết kế công nghiệp"],
  music: ["Thanh nhạc", "Sư phạm âm nhạc", "Biểu diễn"],
  art: ["Thiết kế đồ họa", "Kiến trúc", "Mỹ thuật ứng dụng"],
};

export interface FaqItem {
  question: string;
  answer: string;
}

export const LAB_FAQS: FaqItem[] = [
  {
    question: "Em có thể đổi tổ hợp môn lựa chọn trong năm học lớp 10 không?",
    answer:
      "Theo hướng dẫn của Bộ GD&ĐT, học sinh được phép thay đổi môn tự chọn nhưng thường chỉ thực hiện vào cuối năm học. Em phải tự học bù kiến thức môn mới và thi đạt yêu cầu kiểm tra bổ sung của trường, đồng thời trường phải còn chỗ trong lớp tổ hợp mới. Hãy cân nhắc kỹ trước khi đổi.",
  },
  {
    question: "Môn Lịch sử hiện nay là môn bắt buộc hay tự chọn?",
    answer:
      "Từ năm học 2022–2023, Lịch sử là môn bắt buộc với mọi học sinh THPT. Em không cần chọn Lịch sử trong nhóm 4 môn tự chọn.",
  },
  {
    question: "Trường THPT không mở tổ hợp em muốn học thì sao?",
    answer:
      "Các trường xây dựng tổ hợp dựa trên phòng thí nghiệm, phòng máy và đội ngũ giáo viên. Nếu trường mục tiêu không có tổ hợp ưa thích, hãy chọn tổ hợp tương thích cao thứ hai mà trường đang mở, hoặc cân nhắc trường THPT gần đó có đào tạo tổ hợp phù hợp.",
  },
  {
    question: "Học kém môn tự nhiên thì có nên gượng ép chọn tổ hợp tự nhiên không?",
    answer:
      "Không nên. Các môn Lý, Hóa cấp 3 phân hóa mạnh. Học gượng ép dễ làm điểm GPA lớp 10 sụt giảm — ảnh hưởng xét học bạ đại học — và tạo áp lực kéo dài. Hãy chọn theo thế mạnh và định hướng nghề thực tế của em.",
  },
];

export const ACTION_STEPS = [
  {
    number: 1,
    title: "Liệt kê 2–3 tổ hợp môn tiềm năng nhất",
    description:
      "Dựa trên kết quả tự đánh giá và gợi ý từ Lab, hãy chọn ra 2–3 tổ hợp môn em cảm thấy phù hợp nhất.",
  },
  {
    number: 2,
    title: "Tìm hiểu sâu về các môn học",
    description:
      "Tra cứu nội dung học, yêu cầu và độ khó ở bậc THPT. Nói chuyện với anh chị lớp trên đang học các tổ hợp này.",
  },
  {
    number: 3,
    title: "Tham vấn gia đình và thầy cô",
    description:
      "Chia sẻ kết quả tự đánh giá và suy nghĩ của em với gia đình, thầy cô chủ nhiệm. Lắng nghe nhưng cũng tự tin bảo vệ quan điểm của mình.",
  },
  {
    number: 4,
    title: "Ra quyết định cuối cùng",
    description:
      "Sau khi cân nhắc kỹ, hãy tự tin đưa ra lựa chọn. Đây là con đường của em — em sẽ tự hào với quyết định này!",
  },
] as const;
