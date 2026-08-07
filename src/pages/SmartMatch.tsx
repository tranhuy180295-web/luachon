import { useMemo, useState } from 'react';
import { Link, useLocation, useSearchParams } from 'react-router-dom';
import {
  ArrowLeft,
  Filter,
  GraduationCap,
  MapPin,
  Search,
  Sparkles,
} from 'lucide-react';
import type { University } from '../data/universities';
import { getMatchingUniversities, type UCIResult } from '../data/scoring';
import type { SmartMatchNavState } from './Results';

const BLOCKS = ['A00', 'A01', 'B00', 'C00', 'D01'] as const;

function isExamBlock(value: string | null | undefined): value is (typeof BLOCKS)[number] {
  return !!value && (BLOCKS as readonly string[]).includes(value);
}

function resolveInitialScore(
  searchParams: URLSearchParams,
  state: SmartMatchNavState | null,
): string {
  const fromQuery = searchParams.get('score');
  if (fromQuery && Number.isFinite(Number.parseFloat(fromQuery.replace(',', '.')))) {
    return fromQuery;
  }
  if (state?.score != null && Number.isFinite(state.score)) {
    return String(state.score);
  }
  return '24.5';
}

function resolveInitialBlock(
  searchParams: URLSearchParams,
  state: SmartMatchNavState | null,
): (typeof BLOCKS)[number] {
  const fromQuery = searchParams.get('block');
  if (isExamBlock(fromQuery)) return fromQuery;
  if (isExamBlock(state?.block)) return state.block;
  return 'A00';
}

type RegionFilter = 'all' | University['region'];
type MethodFilter = 'all' | University['admissionMethods'][number];
type TierFilter = 'all' | University['tier'];

const REGION_OPTIONS: { value: RegionFilter; label: string }[] = [
  { value: 'all', label: 'Tất cả' },
  { value: 'North', label: 'Miền Bắc' },
  { value: 'Central', label: 'Miền Trung' },
  { value: 'South', label: 'Miền Nam' },
];

const METHOD_OPTIONS: { value: MethodFilter; label: string }[] = [
  { value: 'all', label: 'Tất cả' },
  { value: 'THPT', label: 'Điểm THPT' },
  { value: 'HocBa', label: 'Học bạ' },
  { value: 'DGNL', label: 'ĐGNL' },
  { value: 'XetTuyenThang', label: 'Xét tuyển thẳng' },
];

const TIER_OPTIONS: { value: TierFilter; label: string }[] = [
  { value: 'all', label: 'Tất cả' },
  { value: 'High', label: 'High-tier' },
  { value: 'Mid', label: 'Mid-tier' },
  { value: 'Flexible', label: 'Flexible-tier' },
];

const TIER_BADGE: Record<University['tier'], string> = {
  High: 'bg-gradient-to-r from-rose-600 to-violet-600 text-white',
  Mid: 'bg-blue-600 text-white',
  Flexible: 'bg-emerald-600 text-white',
};

const TIER_LABEL: Record<University['tier'], string> = {
  High: 'High-tier',
  Mid: 'Mid-tier',
  Flexible: 'Flexible-tier',
};

const STATUS_STYLE: Record<
  UCIResult['status'],
  { badge: string; bar: string; label: string }
> = {
  Safe: {
    badge: 'bg-emerald-100 text-emerald-800 border-emerald-300',
    bar: 'bg-emerald-500',
    label: 'Vùng an toàn',
  },
  Moderate: {
    badge: 'bg-amber-100 text-amber-800 border-amber-300',
    bar: 'bg-amber-500',
    label: 'Vừa sức',
  },
  Challenge: {
    badge: 'bg-red-100 text-red-800 border-red-300',
    bar: 'bg-red-500',
    label: 'Vùng nguy cơ',
  },
};

function getDisplayedCutoff(university: University, block: string): number {
  const exact = university.cutoffScores[block];
  if (typeof exact === 'number') return exact;
  const values = Object.values(university.cutoffScores);
  if (values.length === 0) return 0;
  return values.reduce((sum, v) => sum + v, 0) / values.length;
}

export default function SmartMatch() {
  const [searchParams] = useSearchParams();
  const location = useLocation();
  const navState = (location.state as SmartMatchNavState | null) ?? null;

  const [scoreInput, setScoreInput] = useState(() =>
    resolveInitialScore(searchParams, navState),
  );
  const [block, setBlock] = useState<(typeof BLOCKS)[number]>(() =>
    resolveInitialBlock(searchParams, navState),
  );
  const [region, setRegion] = useState<RegionFilter>('all');
  const [method, setMethod] = useState<MethodFilter>('all');
  const [tier, setTier] = useState<TierFilter>('all');
  const [preferSafer, setPreferSafer] = useState(false);

  const fromResults = Boolean(navState?.fromResults || searchParams.get('score'));

  const studentScore = useMemo(() => {
    const parsed = Number.parseFloat(scoreInput.replace(',', '.'));
    return Number.isFinite(parsed) ? parsed : NaN;
  }, [scoreInput]);

  const scoreValid = Number.isFinite(studentScore) && studentScore >= 0 && studentScore <= 30;

  const results = useMemo(() => {
    if (!scoreValid) return [];

    let list = getMatchingUniversities(studentScore, block);

    if (region !== 'all') {
      list = list.filter((item) => item.university.region === region);
    }
    if (method !== 'all') {
      list = list.filter((item) => item.university.admissionMethods.includes(method));
    }
    if (tier !== 'all') {
      list = list.filter((item) => item.university.tier === tier);
    }
    if (preferSafer) {
      list = list.filter(
        (item) =>
          (item.university.tier === 'Mid' || item.university.tier === 'Flexible') &&
          item.status !== 'Challenge',
      );
    }

    return list;
  }, [scoreValid, studentScore, block, region, method, tier, preferSafer]);

  const handleShowSaferAlternatives = () => {
    setPreferSafer(true);
    setTier('all');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-teal-50">
      <div className="container mx-auto max-w-6xl px-4 py-8">
        <div className="mb-6 flex items-center justify-between gap-4">
          <Link
            to={fromResults ? '/results' : '/'}
            className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-blue-700"
          >
            <ArrowLeft className="h-4 w-4" />
            {fromResults ? 'Về trang kết quả' : 'Về trang chủ'}
          </Link>
        </div>

        <header className="mb-8 text-center">
          <div className="mb-3 flex justify-center">
            <div className="rounded-2xl bg-gradient-to-br from-blue-600 to-teal-500 p-3 text-white shadow-lg">
              <GraduationCap className="h-10 w-10" />
            </div>
          </div>
          <h1 className="mb-2 text-3xl font-bold text-slate-900 md:text-4xl">
            Tra cứu Hệ sinh thái Trường Đại học
          </h1>
          <p className="mx-auto max-w-2xl text-lg text-teal-700">
            <span className="inline-flex items-center gap-1 font-semibold">
              <Sparkles className="h-5 w-5" />
              Smart Match
            </span>{' '}
            — ước lượng mức độ phù hợp (UCI) theo điểm dự kiến và khối thi
          </p>
          {fromResults && (
            <p className="mx-auto mt-3 max-w-2xl rounded-xl border border-violet-200 bg-violet-50 px-4 py-2 text-sm text-violet-900">
              Đã nhận gợi ý từ bài tự đánh giá: điểm ước tính{' '}
              <strong>{scoreInput}</strong>, khối <strong>{block}</strong>. Em có thể chỉnh lại bên
              dưới nếu muốn.
            </p>
          )}
        </header>

        {/* Filter Matrix */}
        <section className="mb-8 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-lg">
          <div className="flex items-center gap-2 border-b border-slate-100 bg-slate-50 px-6 py-4">
            <Filter className="h-5 w-5 text-blue-600" />
            <h2 className="text-lg font-semibold text-slate-800">
              Nhập thông tin & Bộ lọc cá nhân hóa
            </h2>
          </div>

          <div className="grid gap-5 p-6 md:grid-cols-2 lg:grid-cols-3">
            <div className="space-y-2">
              <label htmlFor="score" className="block text-sm font-medium text-slate-700">
                Điểm dự kiến
              </label>
              <input
                id="score"
                type="number"
                step="0.1"
                min={0}
                max={30}
                value={scoreInput}
                onChange={(e) => {
                  setScoreInput(e.target.value);
                  setPreferSafer(false);
                }}
                placeholder="Ví dụ: 24.5"
                className="w-full rounded-xl border border-slate-300 px-4 py-2.5 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
              />
              {!scoreValid && scoreInput !== '' && (
                <p className="text-xs text-red-600">Nhập điểm hợp lệ từ 0 đến 30.</p>
              )}
            </div>

            <div className="space-y-2">
              <label htmlFor="block" className="block text-sm font-medium text-slate-700">
                Khối thi
              </label>
              <select
                id="block"
                value={block}
                onChange={(e) => {
                  setBlock(e.target.value as (typeof BLOCKS)[number]);
                  setPreferSafer(false);
                }}
                className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
              >
                {BLOCKS.map((b) => (
                  <option key={b} value={b}>
                    {b}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-2">
              <label htmlFor="region" className="block text-sm font-medium text-slate-700">
                Khu vực
              </label>
              <select
                id="region"
                value={region}
                onChange={(e) => setRegion(e.target.value as RegionFilter)}
                className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
              >
                {REGION_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-2">
              <label htmlFor="method" className="block text-sm font-medium text-slate-700">
                Phương thức xét tuyển
              </label>
              <select
                id="method"
                value={method}
                onChange={(e) => setMethod(e.target.value as MethodFilter)}
                className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
              >
                {METHOD_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-2">
              <label htmlFor="tier" className="block text-sm font-medium text-slate-700">
                Nhóm trường
              </label>
              <select
                id="tier"
                value={tier}
                onChange={(e) => {
                  setTier(e.target.value as TierFilter);
                  setPreferSafer(false);
                }}
                className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
              >
                {TIER_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex items-end">
              <div className="flex w-full items-center gap-2 rounded-xl bg-blue-50 px-4 py-3 text-sm text-blue-800">
                <Search className="h-4 w-4 shrink-0" />
                <span>
                  {scoreValid
                    ? preferSafer
                      ? `${results.length} trường thay thế vừa sức hơn`
                      : `${results.length} trường khớp bộ lọc`
                    : 'Nhập điểm để bắt đầu Smart Match'}
                </span>
              </div>
            </div>
          </div>

          {preferSafer && (
            <div className="border-t border-amber-100 bg-amber-50 px-6 py-3 text-sm text-amber-900">
              Đang lọc gợi ý thay thế: Mid-tier / Flexible-tier và không thuộc vùng Challenge.{' '}
              <button
                type="button"
                onClick={() => setPreferSafer(false)}
                className="font-semibold underline hover:text-amber-700"
              >
                Bỏ lọc này
              </button>
            </div>
          )}
        </section>

        {/* Results */}
        {!scoreValid ? (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white/70 p-12 text-center text-slate-500">
            Nhập điểm dự kiến để xem danh sách trường và chỉ số phù hợp UCI.
          </div>
        ) : results.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 bg-white p-12 text-center text-slate-600">
            Không có trường nào khớp bộ lọc hiện tại. Hãy nới lỏng điều kiện lọc.
          </div>
        ) : (
          <section className="grid gap-5 md:grid-cols-2">
            {results.map((item) => {
              const { university, compatibilityPercentage, status, recommendation } = item;
              const statusUi = STATUS_STYLE[status];
              const cutoff = getDisplayedCutoff(university, block);
              const hasExactCutoff = university.cutoffScores[block] !== undefined;
              const pct = Math.round(compatibilityPercentage);

              return (
                <article
                  key={university.id}
                  className={`overflow-hidden rounded-2xl border bg-white shadow-md transition hover:shadow-lg ${
                    status === 'Challenge' ? 'border-red-300' : 'border-slate-200'
                  }`}
                >
                  <div className="space-y-4 p-5">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <h3 className="text-lg font-bold text-slate-900">{university.name}</h3>
                        <p className="mt-1 flex items-center gap-2 text-sm text-slate-500">
                          <span className="rounded-md bg-slate-100 px-2 py-0.5 font-mono font-semibold text-slate-700">
                            {university.code}
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <MapPin className="h-3.5 w-3.5" />
                            {university.region === 'North'
                              ? 'Miền Bắc'
                              : university.region === 'Central'
                                ? 'Miền Trung'
                                : 'Miền Nam'}
                          </span>
                        </p>
                      </div>
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-bold ${TIER_BADGE[university.tier]}`}
                      >
                        {TIER_LABEL[university.tier]}
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-lg bg-slate-100 px-3 py-1.5 text-sm text-slate-700">
                        Điểm chuẩn {block}:{' '}
                        <strong className="text-slate-900">{cutoff.toFixed(1)}</strong>
                        {!hasExactCutoff && (
                          <span className="ml-1 text-xs text-slate-500">(ước tính TB)</span>
                        )}
                      </span>
                      <span
                        className={`rounded-full border px-3 py-1 text-xs font-semibold ${statusUi.badge}`}
                      >
                        {statusUi.label}
                      </span>
                    </div>

                    <div>
                      <div className="mb-1.5 flex items-center justify-between text-sm">
                        <span className="font-medium text-slate-600">Độ phù hợp (UCI)</span>
                        <span className="font-bold text-slate-900">{pct}%</span>
                      </div>
                      <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
                        <div
                          className={`h-full rounded-full transition-all ${statusUi.bar}`}
                          style={{ width: `${Math.min(100, Math.max(0, pct))}%` }}
                        />
                      </div>
                    </div>

                    <p className="text-sm leading-relaxed text-slate-600">{recommendation}</p>

                    {status === 'Challenge' && (
                      <div className="rounded-xl border border-red-200 bg-red-50 p-4">
                        <p className="mb-3 font-semibold text-red-800">
                          ⚠️ Vùng nguy cơ cao
                        </p>
                        <button
                          type="button"
                          onClick={handleShowSaferAlternatives}
                          className="w-full rounded-lg bg-white px-4 py-2.5 text-sm font-semibold text-red-700 ring-1 ring-red-200 transition hover:bg-red-100"
                        >
                          Xem các trường thay thế vừa sức hơn
                        </button>
                      </div>
                    )}
                  </div>
                </article>
              );
            })}
          </section>
        )}
      </div>
    </div>
  );
}
