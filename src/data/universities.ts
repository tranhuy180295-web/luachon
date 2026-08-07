export interface University {
  id: string;
  name: string;
  code: string;
  region: 'North' | 'Central' | 'South';
  tier: 'High' | 'Mid' | 'Flexible';
  admissionMethods: Array<'THPT' | 'HocBa' | 'DGNL' | 'XetTuyenThang'>;
  cutoffScores: {
    [block: string]: number;
  };
  description: string;
}

/**
 * ~12 trường đại diện 3 miền (Bắc / Trung / Nam) × 3 tier (High / Mid / Flexible).
 * Điểm chuẩn mang tính tham chiếu theo xu hướng thi tốt nghiệp THPT các năm gần đây
 * (dao động theo năm và ngành; chỉ dùng minh họa trong app).
 */
export const UNIVERSITIES: University[] = [
  // ——— Bắc ———
  {
    id: 'vnu-hn',
    name: 'Đại học Quốc gia Hà Nội',
    code: 'QGH',
    region: 'North',
    tier: 'High',
    admissionMethods: ['THPT', 'HocBa', 'DGNL', 'XetTuyenThang'],
    cutoffScores: { A00: 26.5, A01: 26.0, B00: 26.0, D01: 25.5, C00: 27.0 },
    description:
      'Hệ thống đại học đa ngành hàng đầu miền Bắc với nhiều trường thành viên. Điểm chuẩn các ngành hot thường thuộc nhóm cao nhất cả nước.',
  },
  {
    id: 'hust',
    name: 'Đại học Bách khoa Hà Nội',
    code: 'BKA',
    region: 'North',
    tier: 'High',
    admissionMethods: ['THPT', 'HocBa', 'DGNL', 'XetTuyenThang'],
    cutoffScores: { A00: 27.0, A01: 26.5, B00: 25.5, D07: 26.0 },
    description:
      'Trường kỹ thuật – công nghệ uy tín hàng đầu. Các ngành CNTT, Điện – Điện tử, Cơ khí thường có điểm chuẩn rất cao.',
  },
  {
    id: 'hmu',
    name: 'Đại học Y Hà Nội',
    code: 'YHB',
    region: 'North',
    tier: 'High',
    admissionMethods: ['THPT', 'XetTuyenThang'],
    cutoffScores: { B00: 28.0, A00: 27.5 },
    description:
      'Trường y khoa danh tiếng miền Bắc. Ngành Y khoa thường có điểm chuẩn thuộc top đầu cả nước, chủ yếu xét khối B00.',
  },
  {
    id: 'hav',
    name: 'Học viện Tòa án',
    code: 'HVT',
    region: 'North',
    tier: 'Mid',
    admissionMethods: ['THPT', 'HocBa'],
    cutoffScores: { C00: 25.5, D01: 24.5, A00: 23.5 },
    description:
      'Đào tạo Luật và các ngành phục vụ hệ thống Tòa án. Điểm chuẩn khối C, D ở mức trung bình – khá.',
  },
  {
    id: 'hnmu',
    name: 'Đại học Công nghiệp Hà Nội',
    code: 'DCN',
    region: 'North',
    tier: 'Flexible',
    admissionMethods: ['THPT', 'HocBa', 'DGNL'],
    cutoffScores: { A00: 22.0, A01: 21.5, D01: 21.0, C00: 22.5 },
    description:
      'Đa ngành kỹ thuật – kinh tế – CNTT với nhiều phương thức xét tuyển và ngưỡng điểm linh hoạt.',
  },

  // ——— Trung ———
  {
    id: 'udn',
    name: 'Đại học Đà Nẵng',
    code: 'DDN',
    region: 'Central',
    tier: 'High',
    admissionMethods: ['THPT', 'HocBa', 'DGNL', 'XetTuyenThang'],
    cutoffScores: { A00: 25.5, A01: 25.0, B00: 24.5, D01: 24.0, C00: 25.0 },
    description:
      'Đại học vùng trọng điểm miền Trung (Bách khoa, Kinh tế, Sư phạm, Ngoại ngữ…). Điểm chuẩn các ngành hot thuộc nhóm cao khu vực.',
  },
  {
    id: 'hue-uni',
    name: 'Đại học Huế',
    code: 'DHH',
    region: 'Central',
    tier: 'Mid',
    admissionMethods: ['THPT', 'HocBa', 'XetTuyenThang'],
    cutoffScores: { A00: 23.5, B00: 23.0, C00: 24.5, D01: 23.0 },
    description:
      'Đại học vùng với nhiều trường thành viên (Y Dược, Khoa học, Sư phạm…). Điểm chuẩn trung bình – khá, đa dạng khối A, B, C, D.',
  },
  {
    id: 'duy-tan',
    name: 'Đại học Duy Tân',
    code: 'DDT',
    region: 'Central',
    tier: 'Flexible',
    admissionMethods: ['THPT', 'HocBa', 'DGNL'],
    cutoffScores: { A00: 20.5, A01: 20.0, D01: 19.5, C00: 21.0 },
    description:
      'Trường tư thục lớn tại Đà Nẵng (CNTT, Du lịch, Y khoa…). Nhiều phương thức xét tuyển và ngưỡng điểm linh hoạt.',
  },

  // ——— Nam ———
  {
    id: 'vnu-hcm',
    name: 'Đại học Quốc gia TP. Hồ Chí Minh',
    code: 'QSB',
    region: 'South',
    tier: 'High',
    admissionMethods: ['THPT', 'HocBa', 'DGNL', 'XetTuyenThang'],
    cutoffScores: { A00: 26.5, A01: 26.0, B00: 25.5, D01: 25.0, C00: 26.5 },
    description:
      'Hệ thống đại học hàng đầu miền Nam (Bách Khoa, KHTN, KHXH&NV, Kinh tế – Luật…). Điểm chuẩn và cạnh tranh thuộc nhóm cao nhất.',
  },
  {
    id: 'ueh',
    name: 'Đại học Kinh tế TP. Hồ Chí Minh',
    code: 'KSA',
    region: 'South',
    tier: 'High',
    admissionMethods: ['THPT', 'HocBa', 'DGNL', 'XetTuyenThang'],
    cutoffScores: { A00: 26.0, A01: 25.5, D01: 25.5, D07: 25.0 },
    description:
      'Trường kinh tế – quản trị uy tín miền Nam. Các ngành Tài chính, Marketing, Kinh doanh quốc tế thường có điểm chuẩn cao.',
  },
  {
    id: 'ctu',
    name: 'Đại học Cần Thơ',
    code: 'TCT',
    region: 'South',
    tier: 'Mid',
    admissionMethods: ['THPT', 'HocBa', 'XetTuyenThang'],
    cutoffScores: { A00: 23.5, B00: 23.0, C00: 24.0, D01: 22.5 },
    description:
      'Đại học vùng Đồng bằng sông Cửu Long, đa ngành. Điểm chuẩn trung bình – khá, phục vụ rộng học sinh miền Tây.',
  },
  {
    id: 'iuh',
    name: 'Đại học Công nghiệp TP. Hồ Chí Minh',
    code: 'IUH',
    region: 'South',
    tier: 'Flexible',
    admissionMethods: ['THPT', 'HocBa', 'DGNL'],
    cutoffScores: { A00: 21.5, A01: 21.0, D01: 20.5, C00: 22.0 },
    description:
      'Trường đa ngành kỹ thuật – kinh tế – CNTT tại TP.HCM. Nhiều phương thức xét tuyển và ngưỡng điểm linh hoạt hơn nhóm High-tier.',
  },
];
