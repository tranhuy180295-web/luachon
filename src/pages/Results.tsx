import {
  AlertTriangle,
  BookOpen,
  Flame,
  RefreshCw,
  Sparkles,
  Trophy,
  University,
} from 'lucide-react';
import { useEffect, useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { CATEGORY_LABELS, type Category } from '../data/questions';
import {
  calculateScores,
  estimateExpectedScore,
  getCategoryFeedback,
  getRecommendedBlocks,
  getScenario,
  MAX_SCORES,
  toExamBlockCode,
  type Answer,
  type Scores,
} from '../data/scoring';

export type SmartMatchNavState = {
  score: number;
  block: string;
  fromResults?: boolean;
};

const CATEGORY_ORDER: Category[] = ['CP_TN', 'CP_XH', 'CA', 'SV', 'SC', 'SO'];

export default function Results() {
  const navigate = useNavigate();

  const studentInfo = useMemo(() => {
    try {
      return JSON.parse(localStorage.getItem('studentInfo') || 'null') as {
        name: string;
        school: string;
      } | null;
    } catch {
      return null;
    }
  }, []);

  const answers = useMemo(() => {
    try {
      return JSON.parse(localStorage.getItem('assessmentAnswers') || '[]') as Answer[];
    } catch {
      return [];
    }
  }, []);

  useEffect(() => {
    if (!studentInfo || answers.length === 0) {
      navigate('/');
    }
  }, [studentInfo, answers, navigate]);

  const scores: Scores = useMemo(() => calculateScores(answers), [answers]);
  const scenario = useMemo(() => getScenario(scores), [scores]);
  const blocks = useMemo(() => getRecommendedBlocks(scores), [scores]);

  const bestBlockLetter = blocks[0] ?? 'A';
  const examBlock = toExamBlockCode(bestBlockLetter);
  const expectedScore = estimateExpectedScore(scores, bestBlockLetter);

  if (!studentInfo || answers.length === 0) {
    return null;
  }

  const handleRestart = () => {
    localStorage.removeItem('assessmentAnswers');
    localStorage.removeItem('studentInfo');
    navigate('/');
  };

  const handleOpenSmartMatch = () => {
    const state: SmartMatchNavState = {
      score: expectedScore,
      block: examBlock,
      fromResults: true,
    };
    navigate(`/smart-match?score=${expectedScore}&block=${examBlock}`, { state });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-teal-50">
      <div className="container mx-auto max-w-4xl px-4 py-8">
        <div className="mb-8 text-center">
          <div className="mb-4 flex justify-center">
            <Trophy className="h-16 w-16 text-amber-500" />
          </div>
          <h1 className="mb-2 text-3xl font-bold text-blue-900">Kết quả tự đánh giá</h1>
          <p className="text-lg text-gray-700">
            {studentInfo.name} · {studentInfo.school}
          </p>
        </div>

        <div className={`mb-8 overflow-hidden rounded-xl text-white shadow-lg ${scenario.color}`}>
          <div className="p-6">
            <div className="mb-2 flex items-center gap-2">
              <Sparkles className="h-6 w-6" />
              <h2 className="text-2xl font-bold">{scenario.title}</h2>
            </div>
            <p className="text-lg opacity-95">{scenario.description}</p>
          </div>
        </div>

        <div className="mb-8 overflow-hidden rounded-xl bg-white shadow-lg">
          <div className="border-b bg-teal-50 px-6 py-4">
            <div className="flex items-center gap-2">
              <BookOpen className="h-5 w-5 text-teal-700" />
              <h3 className="text-lg font-semibold text-teal-900">
                Tổ hợp môn / khối đề xuất
              </h3>
            </div>
          </div>
          <div className="flex flex-wrap gap-3 p-6">
            {blocks.map((block) => (
              <span
                key={block}
                className="rounded-full bg-gradient-to-r from-blue-600 to-teal-600 px-6 py-2 text-xl font-bold text-white"
              >
                Khối {block}
              </span>
            ))}
          </div>
          <div className="border-t border-teal-100 bg-teal-50/60 px-6 py-3 text-sm text-teal-900">
            Khối phù hợp nhất để tra cứu trường:{' '}
            <strong>
              {bestBlockLetter} → {examBlock}
            </strong>
            {' · '}
            Điểm dự kiến ước tính từ bài tự đánh giá:{' '}
            <strong>{expectedScore}</strong>
          </div>
        </div>

        <div className="mb-8 overflow-hidden rounded-xl bg-white shadow-lg">
          <div className="border-b bg-blue-50 px-6 py-4">
            <h3 className="text-lg font-semibold text-blue-900">Phân tích theo từng trụ cột</h3>
          </div>
          <div className="space-y-6 p-6">
            {CATEGORY_ORDER.map((category) => {
              const score = scores[category];
              const max = MAX_SCORES[category];
              const percent = Math.round((score / max) * 100);
              return (
                <div key={category} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <p className="font-medium text-gray-800">
                      {CATEGORY_LABELS[category]}{' '}
                      <span className="text-sm text-gray-500">({category})</span>
                    </p>
                    <p className="font-semibold text-blue-700">
                      {score}/{max}
                    </p>
                  </div>
                  <div className="h-2.5 w-full overflow-hidden rounded-full bg-gray-100">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-blue-500 to-teal-500 transition-all"
                      style={{ width: `${percent}%` }}
                    />
                  </div>
                  <p className="text-sm text-gray-600">{getCategoryFeedback(category, score)}</p>
                </div>
              );
            })}
          </div>
        </div>

        {scores.SO >= 16 && (
          <div className="mb-8 rounded-xl border border-red-300 bg-red-50 p-6">
            <div className="mb-2 flex items-center gap-2 text-red-800">
              <AlertTriangle className="h-5 w-5" />
              <p className="font-bold">Lưu ý quan trọng</p>
            </div>
            <p className="text-red-800">
              Điểm ảnh hưởng ngoại cảnh của em khá cao. Hãy dành thời gian lắng nghe bản thân trước
              khi quyết định chọn môn.
            </p>
          </div>
        )}

        <div className="mb-8 rounded-xl border border-amber-200 bg-amber-50 p-6">
          <p className="font-bold text-amber-900">💡 Lời khuyên</p>
          <p className="mt-2 text-amber-900">
            Kết quả này chỉ mang tính định hướng. Em nên trao đổi thêm với thầy cô, gia đình và
            tìm hiểu kỹ hơn về ngành nghề mình quan tâm trước khi đưa ra quyết định cuối cùng.
          </p>
        </div>

        <div className="mb-4">
          <button
            type="button"
            onClick={handleOpenSmartMatch}
            className="flex w-full flex-col items-center gap-2 rounded-2xl bg-gradient-to-r from-violet-600 via-blue-600 to-teal-500 px-6 py-5 text-white shadow-xl transition hover:brightness-110 hover:shadow-2xl sm:flex-row sm:justify-center"
          >
            <University className="h-7 w-7 shrink-0" />
            <span className="text-center text-lg font-bold leading-snug">
              Nâng cao: Tra cứu Hệ sinh thái Trường phù hợp (Smart Match)
            </span>
          </button>
          <p className="mt-2 text-center text-sm text-slate-500">
            Sẽ mở với khối {examBlock} và điểm ước tính {expectedScore} — em có thể chỉnh lại trên
            trang Smart Match.
          </p>
        </div>

        <div className="mb-6">
          <Link
            to="/job-heatmap"
            className="flex w-full items-center justify-center gap-2 rounded-2xl border-2 border-orange-300 bg-gradient-to-r from-orange-50 to-violet-50 px-6 py-4 font-bold text-orange-900 shadow-md transition hover:border-orange-400 hover:shadow-lg"
          >
            <Flame className="h-6 w-6 text-orange-600" />
            Bản đồ Sức nóng Thị trường & So sánh Ngành nghề
          </Link>
        </div>

        <div className="flex justify-center">
          <button
            type="button"
            onClick={handleRestart}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-8 py-3 font-semibold text-slate-700 hover:bg-slate-50"
          >
            <RefreshCw className="h-5 w-5" />
            Làm lại khảo sát
          </button>
        </div>
      </div>
    </div>
  );
}
