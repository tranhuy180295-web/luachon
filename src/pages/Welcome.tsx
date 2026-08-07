import { GraduationCap, Lightbulb, Target, Scale, CheckCircle2, Sparkles, Flame } from 'lucide-react';
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

export default function Welcome() {
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [school, setSchool] = useState('');

  const handleStart = () => {
    if (!name.trim() || !school.trim()) return;
    localStorage.setItem(
      'studentInfo',
      JSON.stringify({ name: name.trim(), school: school.trim() }),
    );
    navigate('/assessment');
  };

  const canStart = name.trim() !== '' && school.trim() !== '';

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-teal-50">
      <div className="container mx-auto max-w-4xl px-4 py-8">
        <div className="mb-8 text-center">
          <div className="mb-4 flex items-center justify-center">
            <GraduationCap className="h-16 w-16 text-blue-600" />
          </div>
          <h1 className="mb-2 text-4xl font-bold text-blue-900">Bộ tiêu chí tự đánh giá</h1>
          <h2 className="text-3xl font-bold text-teal-600">LỰA CHỌN THÔNG MINH</h2>
        </div>

        <div className="mb-8 overflow-hidden rounded-xl border border-blue-200 bg-white shadow-lg">
          <div className="bg-blue-50 px-6 py-4">
            <h4 className="text-lg font-semibold text-blue-900">Mục tiêu của bộ tiêu chí</h4>
            <p className="text-lg text-blue-700">Giúp học sinh lớp 9</p>
          </div>
          <div className="grid gap-6 p-6 md:grid-cols-2">
            <div className="flex gap-3">
              <Lightbulb className="mt-1 h-6 w-6 flex-shrink-0 text-teal-600" />
              <div>
                <p className="font-medium text-gray-800">Tự khám phá năng lực, sở thích</p>
                <p className="text-sm text-gray-600">Hiểu rõ bản thân và khả năng của mình</p>
              </div>
            </div>
            <div className="flex gap-3">
              <Target className="mt-1 h-6 w-6 flex-shrink-0 text-teal-600" />
              <div>
                <p className="font-medium text-gray-800">
                  Hiểu rõ mối liên hệ giữa tổ hợp môn và nghề nghiệp tương lai
                </p>
                <p className="text-sm text-gray-600">Kết nối học tập với định hướng nghề nghiệp</p>
              </div>
            </div>
            <div className="flex gap-3">
              <Scale className="mt-1 h-6 w-6 flex-shrink-0 text-teal-600" />
              <div>
                <p className="font-medium text-gray-800">Cân bằng các tác động ngoại cảnh</p>
                <p className="text-sm text-gray-600">Đánh giá khách quan các yếu tố ảnh hưởng</p>
              </div>
            </div>
            <div className="flex gap-3">
              <CheckCircle2 className="mt-1 h-6 w-6 flex-shrink-0 text-teal-600" />
              <div>
                <p className="font-medium text-gray-800">
                  Đưa ra quyết định có căn cứ và giảm thiểu sự hối tiếc
                </p>
                <p className="text-sm text-gray-600">Ra quyết định sáng suốt cho tương lai</p>
              </div>
            </div>
          </div>
        </div>

        <div className="mb-8 rounded-xl border border-amber-300 bg-amber-50 p-6">
          <p className="mb-2 font-bold text-amber-900">📢 Lời nhắn quan trọng:</p>
          <p className="text-lg text-amber-900">
            Em hãy thành thật với chính mình! Không có câu trả lời nào là &quot;đúng&quot; hay
            &quot;sai&quot;. Bộ tiêu chí này là công cụ để{' '}
            <span className="font-bold">GIÚP ĐỠ em</span>, không phải để đánh giá em.
          </p>
        </div>

        <div className="mb-8 overflow-hidden rounded-xl bg-white shadow-lg">
          <div className="border-b px-6 py-4">
            <h4 className="text-lg font-semibold text-blue-900">Thông tin học sinh</h4>
            <p className="text-gray-600">Vui lòng điền đầy đủ thông tin để bắt đầu</p>
          </div>
          <div className="space-y-6 p-6">
            <div className="space-y-2">
              <label htmlFor="name" className="block text-lg font-medium text-gray-800">
                Họ và tên học sinh <span className="text-red-500">*</span>
              </label>
              <input
                id="name"
                type="text"
                placeholder="Nhập họ và tên đầy đủ"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full rounded-lg border border-gray-300 px-4 py-3 text-lg outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
              />
            </div>
            <div className="space-y-2">
              <label htmlFor="school" className="block text-lg font-medium text-gray-800">
                Trường <span className="text-red-500">*</span>
              </label>
              <input
                id="school"
                type="text"
                placeholder="Nhập tên trường"
                value={school}
                onChange={(e) => setSchool(e.target.value)}
                className="w-full rounded-lg border border-gray-300 px-4 py-3 text-lg outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
              />
            </div>
            <button
              type="button"
              onClick={handleStart}
              disabled={!canStart}
              className="w-full rounded-lg bg-gradient-to-r from-blue-600 to-teal-600 py-4 text-lg font-semibold text-white transition hover:from-blue-700 hover:to-teal-700 disabled:cursor-not-allowed disabled:opacity-50"
            >
              Bắt đầu tự đánh giá
            </button>
          </div>
        </div>

        <div className="mb-4 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            to="/smart-match"
            className="inline-flex items-center gap-2 rounded-lg border border-teal-200 bg-teal-50 px-5 py-3 text-sm font-semibold text-teal-800 transition hover:bg-teal-100"
          >
            <Sparkles className="h-4 w-4" />
            Tra cứu trường đại học Smart Match
          </Link>
          <Link
            to="/job-heatmap"
            className="inline-flex items-center gap-2 rounded-lg border border-orange-200 bg-orange-50 px-5 py-3 text-sm font-semibold text-orange-800 transition hover:bg-orange-100"
          >
            <Flame className="h-4 w-4" />
            Bản đồ Sức nóng Thị trường
          </Link>
        </div>

        <div className="text-center text-gray-600">
          <p className="text-sm">Thời gian hoàn thành dự kiến: 10-15 phút | 27 câu hỏi</p>
        </div>
      </div>
    </div>
  );
}
