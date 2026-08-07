import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getSections, QUESTIONS, SCALE_OPTIONS } from '../data/questions';
import type { Answer } from '../data/scoring';

export default function Assessment() {
  const navigate = useNavigate();
  const sections = useMemo(() => getSections(), []);
  const [sectionIndex, setSectionIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});

  useEffect(() => {
    const info = localStorage.getItem('studentInfo');
    if (!info) {
      navigate('/');
    }
  }, [navigate]);

  const current = sections[sectionIndex];
  const answeredCount = Object.keys(answers).length;
  const progress = Math.round(((sectionIndex + 1) / sections.length) * 100);

  const sectionComplete = current.questions.every((q) => answers[q.id] !== undefined);

  const handleAnswer = (questionId: number, value: number) => {
    setAnswers((prev) => ({ ...prev, [questionId]: value }));
  };

  const handleNext = () => {
    if (!sectionComplete) return;
    if (sectionIndex < sections.length - 1) {
      setSectionIndex((i) => i + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    const payload: Answer[] = Object.entries(answers).map(([questionId, value]) => ({
      questionId: Number(questionId),
      value,
    }));
    localStorage.setItem('assessmentAnswers', JSON.stringify(payload));
    navigate('/results');
  };

  const handleBack = () => {
    if (sectionIndex === 0) {
      navigate('/');
      return;
    }
    setSectionIndex((i) => i - 1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-teal-50">
      <div className="container mx-auto max-w-3xl px-4 py-8">
        <div className="mb-6 text-center">
          <h1 className="mb-2 text-3xl font-bold text-blue-900">Khảo sát tự đánh giá</h1>
          <p className="text-gray-600">
            Đã trả lời: {answeredCount} / {QUESTIONS.length} câu hỏi
          </p>
        </div>

        <div className="mb-6 rounded-xl border border-blue-200 bg-blue-50 p-4">
          <p className="font-medium text-blue-900">
            📝 Hướng dẫn:{' '}
            <span className="font-normal text-blue-800">
              Học sinh đọc kỹ từng câu hỏi và đánh giá mức độ phù hợp với bản thân. Hãy chọn câu
              trả lời thể hiện chính xác nhất cảm nhận của em.
            </span>
          </p>
        </div>

        <div className="mb-4 flex items-center justify-between text-sm text-gray-600">
          <span>
            Phần {sectionIndex + 1} / {sections.length}
          </span>
          <span>{progress}% hoàn thành</span>
        </div>
        <div className="mb-8 h-2 w-full overflow-hidden rounded-full bg-blue-100">
          <div
            className="h-full rounded-full bg-gradient-to-r from-blue-600 to-teal-600 transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>

        <div className="mb-8 overflow-hidden rounded-xl bg-white shadow-lg">
          <div className="border-b bg-blue-50 px-6 py-4">
            <h4 className="text-lg font-semibold text-blue-900">{current.pillar}</h4>
            <p className="text-teal-700">
              {current.group} ({current.category})
            </p>
          </div>

          <div className="space-y-8 p-6">
            {current.questions.map((question, idx) => (
              <div key={question.id} className="space-y-4">
                <p className="text-lg font-medium text-gray-800">
                  <span className="mr-2 inline-flex h-7 w-7 items-center justify-center rounded-full bg-blue-600 text-sm font-bold text-white">
                    {question.id}
                  </span>
                  {question.text}
                </p>
                <div className="space-y-2 pl-1">
                  {SCALE_OPTIONS.map((option) => {
                    const selected = answers[question.id] === option.value;
                    return (
                      <label
                        key={`${question.id}-${option.value}`}
                        className={`flex cursor-pointer items-center gap-3 rounded-lg border px-4 py-3 transition ${
                          selected
                            ? 'border-blue-500 bg-blue-50 ring-2 ring-blue-200'
                            : 'border-gray-200 hover:border-blue-300 hover:bg-gray-50'
                        }`}
                      >
                        <input
                          type="radio"
                          name={`q-${question.id}`}
                          value={option.value}
                          checked={selected}
                          onChange={() => handleAnswer(question.id, option.value)}
                          className="h-4 w-4 accent-blue-600"
                        />
                        <span className="text-gray-700">{option.label}</span>
                      </label>
                    );
                  })}
                </div>
                {idx < current.questions.length - 1 && (
                  <hr className="border-gray-100" />
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={handleBack}
            className="rounded-lg border border-gray-300 bg-white px-6 py-3 font-medium text-gray-700 hover:bg-gray-50"
          >
            Quay lại
          </button>
          <div className="flex flex-col items-end gap-2">
            {!sectionComplete && (
              <p className="text-sm text-amber-700">
                Vui lòng trả lời tất cả câu hỏi trong phần này
              </p>
            )}
            <button
              type="button"
              onClick={handleNext}
              disabled={!sectionComplete}
              className="rounded-lg bg-gradient-to-r from-blue-600 to-teal-600 px-8 py-3 font-semibold text-white hover:from-blue-700 hover:to-teal-700 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {sectionIndex === sections.length - 1 ? 'Xem kết quả' : 'Tiếp theo'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
