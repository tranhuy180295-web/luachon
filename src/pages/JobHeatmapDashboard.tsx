import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  Flame,
  Lightbulb,
  Scale,
  Swords,
  TrendingUp,
} from 'lucide-react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  CATEGORY_LABELS,
  JOB_MARKET_DATA,
  type CompetitionRatio,
  type JobMarketItem,
} from '../data/jobMarketData';

type TabId = 'overview' | 'compare';

const COMPETITION_SCORE: Record<CompetitionRatio, number> = {
  thấp: 1,
  'trung bình': 2,
  cao: 3,
};

const COMPETITION_BADGE: Record<CompetitionRatio, string> = {
  thấp: 'bg-emerald-100 text-emerald-800',
  'trung bình': 'bg-amber-100 text-amber-800',
  cao: 'bg-red-100 text-red-800',
};

function buildAdvice(a: JobMarketItem, b: JobMarketItem): string {
  const salaryWinner = a.avgStartingSalary >= b.avgStartingSalary ? a : b;
  const growthWinner = a.growthRate5Y >= b.growthRate5Y ? a : b;
  const cheaper = a.estimatedTuition <= b.estimatedTuition ? a : b;
  const faster = a.trainingYears <= b.trainingYears ? a : b;
  const easierEntry =
    COMPETITION_SCORE[a.competitionRatio] <= COMPETITION_SCORE[b.competitionRatio] ? a : b;

  const sameCategory = a.category === b.category;

  if (!sameCategory) {
    const modern = a.category === 'modern' ? a : b;
    const traditional = a.category === 'traditional' ? a : b;
    return (
      `${modern.name} thường có tốc độ tăng trưởng và lương khởi điểm hấp dẫn hơn trong ngắn–trung hạn, ` +
      `nhưng cạnh tranh kỹ năng cũng khắt khe. ${traditional.name} mang tính ổn định xã hội và lộ trình nghề rõ hơn. ` +
      `Nếu em ưu tiên thu nhập & xu hướng: nghiêng về ${growthWinner.name}; ` +
      `nếu ưu tiên thời gian/chi phí đào tạo: cân nhắc ${faster.name} (học ${faster.trainingYears} năm, ~${faster.estimatedTuition} triệu/năm). ` +
      `Hãy đối chiếu thêm với năng lực và sở thích thật của em, không chỉ theo “ngành hot”.`
    );
  }

  return (
    `Cùng nhóm ${CATEGORY_LABELS[a.category].toLowerCase()}: ` +
    `${salaryWinner.name} dẫn về lương khởi điểm (~${salaryWinner.avgStartingSalary} triệu/tháng), ` +
    `${growthWinner.name} mạnh hơn về tiềm năng 5 năm (+${growthWinner.growthRate5Y}%). ` +
    `Về đầu tư học tập, ${cheaper.name} tiết kiệm hơn; ${easierEntry.name} có tỉ lệ chọi việc làm ${easierEntry.competitionRatio} hơn. ` +
    `Em nên chọn ngành khớp năng lực cốt lõi và môi trường làm việc mong muốn, rồi dùng các chỉ số trên để kiểm chứng kỳ vọng.`
  );
}

function MetricCard({
  label,
  valueA,
  valueB,
  nameA,
  nameB,
  better,
}: {
  label: string;
  valueA: string;
  valueB: string;
  nameA: string;
  nameB: string;
  better: 'a' | 'b' | 'tie';
}) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <p className="mb-3 text-center text-xs font-semibold uppercase tracking-wide text-slate-500">
        {label}
      </p>
      <div className="grid grid-cols-2 gap-3">
        <div
          className={`rounded-lg p-3 text-center ${
            better === 'a' ? 'bg-teal-50 ring-2 ring-teal-400' : 'bg-slate-50'
          }`}
        >
          <p className="text-xs text-slate-500">{nameA}</p>
          <p className="mt-1 text-lg font-bold text-slate-900">{valueA}</p>
        </div>
        <div
          className={`rounded-lg p-3 text-center ${
            better === 'b' ? 'bg-violet-50 ring-2 ring-violet-400' : 'bg-slate-50'
          }`}
        >
          <p className="text-xs text-slate-500">{nameB}</p>
          <p className="mt-1 text-lg font-bold text-slate-900">{valueB}</p>
        </div>
      </div>
    </div>
  );
}

export default function JobHeatmapDashboard() {
  const [tab, setTab] = useState<TabId>('overview');
  const [jobAId, setJobAId] = useState('doctor');
  const [jobBId, setJobBId] = useState('semiconductor');

  const chartData = useMemo(
    () =>
      JOB_MARKET_DATA.map((job) => ({
        id: job.id,
        name: job.name.length > 18 ? `${job.name.slice(0, 16)}…` : job.name,
        fullName: job.name,
        salary: job.avgStartingSalary,
        growth: job.growthRate5Y,
        category: job.category,
        fillSalary: job.category === 'modern' ? '#0d9488' : '#2563eb',
        fillGrowth: job.category === 'modern' ? '#8b5cf6' : '#f59e0b',
      })),
    [],
  );

  const jobA = JOB_MARKET_DATA.find((j) => j.id === jobAId) ?? JOB_MARKET_DATA[0];
  const jobB = JOB_MARKET_DATA.find((j) => j.id === jobBId) ?? JOB_MARKET_DATA[1];
  const advice = useMemo(() => buildAdvice(jobA, jobB), [jobA, jobB]);

  const compare = (getter: (j: JobMarketItem) => number, higherIsBetter: boolean) => {
    const va = getter(jobA);
    const vb = getter(jobB);
    if (va === vb) return 'tie' as const;
    if (higherIsBetter) return va > vb ? ('a' as const) : ('b' as const);
    return va < vb ? ('a' as const) : ('b' as const);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-orange-50/40 to-violet-50">
      <div className="container mx-auto max-w-6xl px-4 py-8">
        <div className="mb-6">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-orange-700"
          >
            <ArrowLeft className="h-4 w-4" />
            Về trang chủ
          </Link>
        </div>

        <header className="mb-8 text-center">
          <div className="mb-3 flex justify-center">
            <div className="rounded-2xl bg-gradient-to-br from-orange-500 to-violet-600 p-3 text-white shadow-lg">
              <Flame className="h-10 w-10" />
            </div>
          </div>
          <h1 className="mb-2 text-3xl font-bold text-slate-900 md:text-4xl">
            Bản đồ Sức nóng Thị trường
          </h1>
          <p className="mx-auto max-w-2xl text-slate-600">
            So sánh ngành nghề truyền thống và công nghệ theo lương khởi điểm, tăng trưởng nhu cầu
            nhân lực và chi phí đào tạo — giúp em nhìn nhận khách quan hơn trước khi chọn hướng.
          </p>
        </header>

        {/* Tabs */}
        <div className="mb-6 flex flex-wrap justify-center gap-2">
          <button
            type="button"
            onClick={() => setTab('overview')}
            className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition ${
              tab === 'overview'
                ? 'bg-gradient-to-r from-orange-500 to-violet-600 text-white shadow-md'
                : 'bg-white text-slate-600 ring-1 ring-slate-200 hover:bg-slate-50'
            }`}
          >
            <TrendingUp className="h-4 w-4" />
            Tổng quan Sức nóng
          </button>
          <button
            type="button"
            onClick={() => setTab('compare')}
            className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition ${
              tab === 'compare'
                ? 'bg-gradient-to-r from-orange-500 to-violet-600 text-white shadow-md'
                : 'bg-white text-slate-600 ring-1 ring-slate-200 hover:bg-slate-50'
            }`}
          >
            <Swords className="h-4 w-4" />
            So sánh Đối đầu
          </button>
        </div>

        {tab === 'overview' && (
          <section className="space-y-6">
            <div className="flex flex-wrap justify-center gap-4 text-sm">
              <span className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-3 py-1 text-blue-800">
                <span className="h-2.5 w-2.5 rounded-full bg-blue-600" />
                Truyền thống
              </span>
              <span className="inline-flex items-center gap-2 rounded-full bg-teal-50 px-3 py-1 text-teal-800">
                <span className="h-2.5 w-2.5 rounded-full bg-teal-600" />
                Công nghệ & Xu hướng mới
              </span>
            </div>

            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white p-4 shadow-lg md:p-6">
              <h2 className="mb-1 text-lg font-semibold text-slate-800">
                Lương khởi điểm trung bình (triệu VNĐ/tháng)
              </h2>
              <p className="mb-4 text-sm text-slate-500">
                So sánh nhanh giữa các ngành — thanh cao hơn = mức khởi điểm hấp dẫn hơn.
              </p>
              <div className="h-80 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={chartData} margin={{ top: 8, right: 8, left: 0, bottom: 64 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                    <XAxis
                      dataKey="name"
                      angle={-35}
                      textAnchor="end"
                      interval={0}
                      tick={{ fontSize: 11, fill: '#64748b' }}
                    />
                    <YAxis tick={{ fontSize: 12, fill: '#64748b' }} unit="tr" />
                    <Tooltip
                      formatter={(value) => [`${value} triệu/tháng`, 'Lương khởi điểm']}
                      labelFormatter={(_, payload) =>
                        (payload?.[0]?.payload?.fullName as string) ?? ''
                      }
                    />
                    <Bar dataKey="salary" name="Lương khởi điểm" radius={[6, 6, 0, 0]}>
                      {chartData.map((entry) => (
                        <Cell key={entry.id} fill={entry.fillSalary} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white p-4 shadow-lg md:p-6">
              <h2 className="mb-1 text-lg font-semibold text-slate-800">
                Tốc độ tăng trưởng nhu cầu nhân lực 5 năm (%)
              </h2>
              <p className="mb-4 text-sm text-slate-500">
                “Sức nóng” thị trường — ngành công nghệ thường tăng nhanh hơn nhóm truyền thống.
              </p>
              <div className="h-80 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={chartData} margin={{ top: 8, right: 8, left: 0, bottom: 64 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                    <XAxis
                      dataKey="name"
                      angle={-35}
                      textAnchor="end"
                      interval={0}
                      tick={{ fontSize: 11, fill: '#64748b' }}
                    />
                    <YAxis tick={{ fontSize: 12, fill: '#64748b' }} unit="%" />
                    <Tooltip
                      formatter={(value) => [`${value}%`, 'Tăng trưởng 5 năm']}
                      labelFormatter={(_, payload) =>
                        (payload?.[0]?.payload?.fullName as string) ?? ''
                      }
                    />
                    <Legend />
                    <Bar dataKey="growth" name="Tăng trưởng 5 năm" radius={[6, 6, 0, 0]}>
                      {chartData.map((entry) => (
                        <Cell key={`g-${entry.id}`} fill={entry.fillGrowth} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Mini heatmap cards */}
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {JOB_MARKET_DATA.map((job) => {
                const heat = Math.min(100, Math.round((job.growthRate5Y / 30) * 100));
                return (
                  <div
                    key={job.id}
                    className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm"
                  >
                    <div className="mb-2 flex items-start justify-between gap-2">
                      <h3 className="font-semibold text-slate-900">{job.name}</h3>
                      <span
                        className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-bold uppercase ${
                          job.category === 'modern'
                            ? 'bg-violet-100 text-violet-700'
                            : 'bg-blue-100 text-blue-700'
                        }`}
                      >
                        {job.category === 'modern' ? 'Modern' : 'Truyền thống'}
                      </span>
                    </div>
                    <p className="mb-3 line-clamp-2 text-xs text-slate-500">{job.description}</p>
                    <div className="mb-1 flex justify-between text-xs text-slate-600">
                      <span>Sức nóng</span>
                      <span className="font-semibold">{heat}%</span>
                    </div>
                    <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-amber-400 via-orange-500 to-rose-500"
                        style={{ width: `${heat}%` }}
                      />
                    </div>
                    <p className="mt-2 text-xs text-slate-600">
                      Lương ~{job.avgStartingSalary}tr · Tăng trưởng +{job.growthRate5Y}%
                    </p>
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {tab === 'compare' && (
          <section className="space-y-6">
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-lg">
              <div className="mb-4 flex items-center gap-2 text-slate-800">
                <Scale className="h-5 w-5 text-violet-600" />
                <h2 className="text-lg font-semibold">Chọn 2 ngành để so sánh</h2>
              </div>
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <label htmlFor="job-a" className="text-sm font-medium text-teal-800">
                    Ngành A
                  </label>
                  <select
                    id="job-a"
                    value={jobAId}
                    onChange={(e) => setJobAId(e.target.value)}
                    className="w-full rounded-xl border border-teal-200 bg-teal-50/50 px-4 py-3 outline-none focus:ring-2 focus:ring-teal-300"
                  >
                    {JOB_MARKET_DATA.map((job) => (
                      <option key={job.id} value={job.id}>
                        {job.name} ({CATEGORY_LABELS[job.category]})
                      </option>
                    ))}
                  </select>
                </div>
                <div className="space-y-2">
                  <label htmlFor="job-b" className="text-sm font-medium text-violet-800">
                    Ngành B
                  </label>
                  <select
                    id="job-b"
                    value={jobBId}
                    onChange={(e) => setJobBId(e.target.value)}
                    className="w-full rounded-xl border border-violet-200 bg-violet-50/50 px-4 py-3 outline-none focus:ring-2 focus:ring-violet-300"
                  >
                    {JOB_MARKET_DATA.map((job) => (
                      <option key={job.id} value={job.id}>
                        {job.name} ({CATEGORY_LABELS[job.category]})
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {jobAId === jobBId && (
                <p className="mt-3 text-sm text-amber-700">
                  Em đang chọn cùng một ngành. Hãy chọn ngành thứ hai khác để so sánh đối đầu.
                </p>
              )}
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div className="rounded-2xl border-2 border-teal-200 bg-gradient-to-br from-teal-50 to-white p-5 shadow-md">
                <p className="text-xs font-bold uppercase text-teal-600">Ngành A</p>
                <h3 className="mt-1 text-xl font-bold text-slate-900">{jobA.name}</h3>
                <p className="mt-2 text-sm text-slate-600">{jobA.description}</p>
              </div>
              <div className="rounded-2xl border-2 border-violet-200 bg-gradient-to-br from-violet-50 to-white p-5 shadow-md">
                <p className="text-xs font-bold uppercase text-violet-600">Ngành B</p>
                <h3 className="mt-1 text-xl font-bold text-slate-900">{jobB.name}</h3>
                <p className="mt-2 text-sm text-slate-600">{jobB.description}</p>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <MetricCard
                label="Thời gian học (năm)"
                nameA={jobA.name}
                nameB={jobB.name}
                valueA={`${jobA.trainingYears} năm`}
                valueB={`${jobB.trainingYears} năm`}
                better={compare((j) => j.trainingYears, false)}
              />
              <MetricCard
                label="Chi phí học (triệu VNĐ/năm)"
                nameA={jobA.name}
                nameB={jobB.name}
                valueA={`${jobA.estimatedTuition}tr`}
                valueB={`${jobB.estimatedTuition}tr`}
                better={compare((j) => j.estimatedTuition, false)}
              />
              <MetricCard
                label="Lương khởi điểm (triệu/tháng)"
                nameA={jobA.name}
                nameB={jobB.name}
                valueA={`${jobA.avgStartingSalary}tr`}
                valueB={`${jobB.avgStartingSalary}tr`}
                better={compare((j) => j.avgStartingSalary, true)}
              />
              <MetricCard
                label="Tiềm năng 5 năm tới (tăng trưởng)"
                nameA={jobA.name}
                nameB={jobB.name}
                valueA={`+${jobA.growthRate5Y}%`}
                valueB={`+${jobB.growthRate5Y}%`}
                better={compare((j) => j.growthRate5Y, true)}
              />
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
              <p className="mb-3 text-center text-xs font-semibold uppercase tracking-wide text-slate-500">
                Tỉ lệ chọi việc làm
              </p>
              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-lg bg-slate-50 p-3 text-center">
                  <p className="text-xs text-slate-500">{jobA.name}</p>
                  <span
                    className={`mt-2 inline-block rounded-full px-3 py-1 text-sm font-bold capitalize ${COMPETITION_BADGE[jobA.competitionRatio]}`}
                  >
                    {jobA.competitionRatio}
                  </span>
                </div>
                <div className="rounded-lg bg-slate-50 p-3 text-center">
                  <p className="text-xs text-slate-500">{jobB.name}</p>
                  <span
                    className={`mt-2 inline-block rounded-full px-3 py-1 text-sm font-bold capitalize ${COMPETITION_BADGE[jobB.competitionRatio]}`}
                  >
                    {jobB.competitionRatio}
                  </span>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-amber-200 bg-amber-50 p-6 shadow-md">
              <div className="mb-2 flex items-center gap-2 text-amber-900">
                <Lightbulb className="h-5 w-5" />
                <h3 className="text-lg font-bold">Lời khuyên hướng nghiệp</h3>
              </div>
              <p className="leading-relaxed text-amber-950">{advice}</p>
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
