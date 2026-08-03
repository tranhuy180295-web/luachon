# AGENTS.md — Lựa chọn thông minh

Self-assessment web app giúp học sinh lớp 9 Việt Nam khám phá sở thích và chọn tổ hợp môn / hướng nghề nghiệp.

## Stack

- **Vite 6** + **React 19** + **TypeScript**
- **React Router 7** (`createBrowserRouter`)
- **Tailwind CSS 4** (`@tailwindcss/vite`)
- **Radix UI** primitives + **lucide-react** icons
- **Recharts** cho biểu đồ kết quả
- Path alias: `@/` → `src/`

## Cấu trúc

```
src/
  pages/          # Route screens (Home, Assessment, Results, CareerHub)
  components/
    ui/           # Shared primitives (card, tabs, …)
    subject-lab/  # Lab tổ hợp môn
  data/           # Static content: questions, university guide, subject lab
  lib/            # scoring, subjectMatch, cn()
  types/          # Shared TypeScript types
```

## Commands

```bash
npm run dev       # local dev server
npm run build     # tsc + vite build → dist/
npm run preview   # preview production build
```

## Conventions

- UI/copy chính bằng **tiếng Việt**; code identifiers bằng English.
- Functional components; pages in `src/pages`, shared UI in `src/components/ui`.
- Styling: Tailwind utilities; merge classes với `cn()` từ `@/lib/utils`.
- Types tập trung ở `src/types/index.ts`.
- Data tĩnh (câu hỏi, ngành, hướng dẫn) nằm trong `src/data/` — ưu tiên sửa data thay vì hardcode trong UI.
- Scoring / matching logic nằm trong `src/lib/` — giữ tách khỏi components.

## Routes

| Path | Page |
|------|------|
| `/` | HomePage |
| `/assessment` | AssessmentPage |
| `/results` | ResultsPage |
| `/career-hub` | CareerHubPage |

## Agent notes

- Không thêm backend/API trừ khi được yêu cầu — app hiện là client-only SPA.
- Không commit secrets; chưa có env vars production.
- Deploy: static (`dist/`); chưa có config Vercel/Netlify trong repo.
- Khi đổi scoring hoặc category keys (`CP_TN`, `CP_XH`, `CA`, `SV`, `SC`, `SO`), kiểm tra cả `types`, `data`, và `lib/scoring.ts`.
