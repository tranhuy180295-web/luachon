# Bộ tiêu chí tự đánh giá – Lựa chọn thông minh

Ứng dụng web giúp học sinh lớp 9 tự đánh giá năng lực, sở thích và các yếu tố ảnh hưởng khi chọn tổ hợp môn / định hướng nghề nghiệp.

Dựa trên giao diện và logic của [Student Self-Assessment App UI](https://student-self-assessment-app-ui.vercel.app/).

## Tính năng

- Form nhập họ tên và trường
- 27 câu hỏi Likert (thang 1–5), chia 6 phần theo trụ cột
- Tính điểm theo nhóm: CP_TN, CP_XH, CA, SV, SC, SO
- Phân tích kịch bản, gợi ý khối môn và feedback từng trụ cột
- Lưu tạm thông tin trên `localStorage` (không cần backend)

## Chạy dự án

```bash
npm install
npm run dev
```

Mở trình duyệt tại địa chỉ Vite in ra (thường là `http://localhost:5173`).

## Build

```bash
npm run build
npm run preview
```

## Cấu trúc

```
src/
  data/
    questions.ts   # 27 câu hỏi + thang điểm
    scoring.ts     # Logic tính điểm & kịch bản
  pages/
    Welcome.tsx
    Assessment.tsx
    Results.tsx
  App.tsx
```

## Tech stack

- React 19 + TypeScript
- Vite
- React Router
- Tailwind CSS 4
- Lucide React
