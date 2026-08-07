export type JobCategory = 'traditional' | 'modern';
export type CompetitionRatio = 'thấp' | 'trung bình' | 'cao';

export interface JobMarketItem {
  id: string;
  name: string;
  category: JobCategory;
  avgStartingSalary: number;
  growthRate5Y: number;
  competitionRatio: CompetitionRatio;
  trainingYears: number;
  estimatedTuition: number;
  description: string;
}

export const JOB_MARKET_DATA: JobMarketItem[] = [
  // —— Nhóm truyền thống ——
  {
    id: 'doctor',
    name: 'Bác sĩ Y khoa',
    category: 'traditional',
    avgStartingSalary: 12,
    growthRate5Y: 8,
    competitionRatio: 'cao',
    trainingYears: 6,
    estimatedTuition: 55,
    description:
      'Nhu cầu ổn định lâu dài, uy tín xã hội cao. Đào tạo dài, cạnh tranh đầu vào và đầu ra mạnh; thu nhập tăng rõ sau khi có chứng chỉ hành nghề.',
  },
  {
    id: 'teacher',
    name: 'Sư phạm',
    category: 'traditional',
    avgStartingSalary: 7,
    growthRate5Y: 5,
    competitionRatio: 'trung bình',
    trainingYears: 4,
    estimatedTuition: 18,
    description:
      'Ngành thiết yếu cho xã hội, cơ hội việc làm công lập ổn định. Lương khởi điểm khiêm tốn nhưng có lộ trình thăng tiến và phúc lợi rõ ràng.',
  },
  {
    id: 'lawyer',
    name: 'Luật sư',
    category: 'traditional',
    avgStartingSalary: 10,
    growthRate5Y: 7,
    competitionRatio: 'cao',
    trainingYears: 4,
    estimatedTuition: 30,
    description:
      'Yêu cầu tư duy phản biện và kỹ năng giao tiếp mạnh. Thu nhập biến động theo lĩnh vực (doanh nghiệp, hình sự, dân sự) và kinh nghiệm hành nghề.',
  },
  {
    id: 'accountant',
    name: 'Kế toán',
    category: 'traditional',
    avgStartingSalary: 8,
    growthRate5Y: 4,
    competitionRatio: 'trung bình',
    trainingYears: 4,
    estimatedTuition: 22,
    description:
      'Ngành kinh điển trong doanh nghiệp. Nhu cầu ổn định nhưng cạnh tranh cao ở vị trí phổ thông; chứng chỉ chuyên sâu giúp tăng thu nhập.',
  },
  {
    id: 'pharmacist',
    name: 'Dược sĩ',
    category: 'traditional',
    avgStartingSalary: 9,
    growthRate5Y: 6,
    competitionRatio: 'cao',
    trainingYears: 5,
    estimatedTuition: 40,
    description:
      'Gắn với hệ thống y tế và chuỗi bán lẻ dược phẩm. Đào tạo chuyên sâu, cơ hội việc làm đa dạng từ bệnh viện đến doanh nghiệp dược.',
  },
  {
    id: 'civil-engineer',
    name: 'Kỹ sư Xây dựng',
    category: 'traditional',
    avgStartingSalary: 9,
    growthRate5Y: 6,
    competitionRatio: 'trung bình',
    trainingYears: 4,
    estimatedTuition: 25,
    description:
      'Phụ thuộc chu kỳ đầu tư hạ tầng và bất động sản. Phù hợp học sinh thích thực địa, kỹ thuật và quản lý dự án.',
  },

  // —— Nhóm Công nghệ & Xu hướng mới ——
  {
    id: 'semiconductor',
    name: 'Kỹ sư Vi mạch / Bán dẫn',
    category: 'modern',
    avgStartingSalary: 18,
    growthRate5Y: 22,
    competitionRatio: 'trung bình',
    trainingYears: 4,
    estimatedTuition: 35,
    description:
      'Ngành chiến lược quốc gia, nhu cầu nhân lực tăng nhanh nhờ đầu tư FDI. Yêu cầu nền tảng Toán – Lý – Điện tử vững; lương khởi điểm hấp dẫn.',
  },
  {
    id: 'ai-engineer',
    name: 'Trí tuệ nhân tạo (AI)',
    category: 'modern',
    avgStartingSalary: 20,
    growthRate5Y: 28,
    competitionRatio: 'cao',
    trainingYears: 4,
    estimatedTuition: 40,
    description:
      'Tăng trưởng nóng trên toàn cầu. Cạnh tranh cao về năng lực lập trình, toán học và portfolio; thu nhập cao nếu có kỹ năng thực chiến.',
  },
  {
    id: 'data-science',
    name: 'Khoa học dữ liệu (Data Science)',
    category: 'modern',
    avgStartingSalary: 16,
    growthRate5Y: 24,
    competitionRatio: 'trung bình',
    trainingYears: 4,
    estimatedTuition: 35,
    description:
      'Doanh nghiệp số hóa mạnh kéo theo nhu cầu phân tích dữ liệu. Kết hợp Toán – Tin – tư duy nghiệp vụ; dễ chuyển đổi sang nhiều lĩnh vực.',
  },
  {
    id: 'automation',
    name: 'Tự động hóa',
    category: 'modern',
    avgStartingSalary: 14,
    growthRate5Y: 18,
    competitionRatio: 'thấp',
    trainingYears: 4,
    estimatedTuition: 28,
    description:
      'Phục vụ nhà máy thông minh và công nghiệp 4.0. Tỉ lệ chọi việc làm thấp hơn một số ngành IT thuần; phù hợp học sinh thích cơ điện tử.',
  },
  {
    id: 'cybersecurity',
    name: 'An ninh mạng',
    category: 'modern',
    avgStartingSalary: 15,
    growthRate5Y: 20,
    competitionRatio: 'trung bình',
    trainingYears: 4,
    estimatedTuition: 32,
    description:
      'Nhu cầu bảo vệ hệ thống số tăng mạnh. Cần tư duy phản công / phòng thủ và cập nhật kiến thức liên tục; chứng chỉ quốc tế là lợi thế.',
  },
  {
    id: 'fintech',
    name: 'Công nghệ tài chính (Fintech)',
    category: 'modern',
    avgStartingSalary: 15,
    growthRate5Y: 19,
    competitionRatio: 'trung bình',
    trainingYears: 4,
    estimatedTuition: 30,
    description:
      'Giao thoa tài chính – công nghệ. Cơ hội trong ngân hàng số, thanh toán và startup; cần nền tảng Kinh tế hoặc CNTT linh hoạt.',
  },
];

export const CATEGORY_LABELS: Record<JobCategory, string> = {
  traditional: 'Truyền thống',
  modern: 'Công nghệ & Xu hướng mới',
};

export function getJobById(id: string): JobMarketItem | undefined {
  return JOB_MARKET_DATA.find((job) => job.id === id);
}
