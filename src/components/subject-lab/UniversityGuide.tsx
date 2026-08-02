import { useMemo, useState } from "react";
import { GraduationCap, MapPin, Search } from "lucide-react";
import {
  SCORE_DISCLAIMER,
  UNIVERSITY_GUIDE,
  type CareerLaneId,
} from "@/data/universityGuide";
import { Input } from "@/components/ui/input";

const LANE_TABS: { id: CareerLaneId | "all"; label: string }[] = [
  { id: "all", label: "Tất cả" },
  { id: "tech", label: "Kỹ thuật – Kinh doanh" },
  { id: "health", label: "Y – Sinh – Nông" },
  { id: "social", label: "Xã hội – Luật" },
  { id: "arts", label: "Kiến trúc – NK" },
];

export function UniversityGuide() {
  const [lane, setLane] = useState<CareerLaneId | "all">("all");
  const [query, setQuery] = useState("");
  const [typeFilter, setTypeFilter] = useState<"all" | "Đại học" | "Cao đẳng">(
    "all"
  );

  const rows = useMemo(() => {
    const guides =
      lane === "all"
        ? UNIVERSITY_GUIDE
        : UNIVERSITY_GUIDE.filter((g) => g.laneId === lane);

    const q = query.trim().toLowerCase();

    return guides.flatMap((g) =>
      g.programs
        .filter((p) => {
          if (typeFilter !== "all" && p.schoolType !== typeFilter) return false;
          if (!q) return true;
          return (
            p.major.toLowerCase().includes(q) ||
            p.school.toLowerCase().includes(q) ||
            p.blocks.toLowerCase().includes(q) ||
            g.title.toLowerCase().includes(q)
          );
        })
        .map((p) => ({ ...p, laneTitle: g.title, laneId: g.laneId }))
    );
  }, [lane, query, typeFilter]);

  const activeGuide =
    lane === "all" ? null : UNIVERSITY_GUIDE.find((g) => g.laneId === lane);

  return (
    <section id="university-guide" className="scroll-mt-8">
      <p className="lab-kicker">Bản đồ nghề → Trường đào tạo</p>
      <h2 className="lab-heading">Ngành & trường ĐH / CĐ · Điểm chuẩn 2025</h2>
      <p className="lab-lead mb-6">
        Tổng hợp các ngành phù hợp từng làn của Bản đồ nghề, kèm khoảng điểm
        đầu vào năm 2025 (xét tuyển THPT) tại nhiều trường trên cả nước. Tham
        chiếu từ công bố công khai mùa tuyển sinh 2025.
      </p>

      <div className="flex flex-wrap gap-2 mb-4">
        {LANE_TABS.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setLane(tab.id)}
            className={`rounded-md px-3 py-1.5 text-sm font-medium border transition-colors ${
              lane === tab.id
                ? "bg-lab-primary text-white border-lab-primary"
                : "bg-lab-surface text-lab-muted border-lab-border hover:border-lab-primary hover:text-lab-primary"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {activeGuide && (
        <p className="text-sm text-lab-muted mb-4 border-l-2 border-lab-primary pl-3">
          {activeGuide.description}
        </p>
      )}

      <div className="flex flex-col sm:flex-row gap-3 mb-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-lab-muted" />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Tìm ngành, trường, khối thi…"
            className="pl-9 bg-lab-surface border-lab-border text-lab-text"
          />
        </div>
        <div className="flex gap-2">
          {(["all", "Đại học", "Cao đẳng"] as const).map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setTypeFilter(t)}
              className={`rounded-md px-3 py-2 text-sm border ${
                typeFilter === t
                  ? "bg-lab-secondary text-white border-lab-secondary"
                  : "bg-lab-surface text-lab-muted border-lab-border"
              }`}
            >
              {t === "all" ? "ĐH + CĐ" : t}
            </button>
          ))}
        </div>
      </div>

      <p className="text-xs text-lab-muted mb-3">
        Hiển thị <strong className="text-lab-text">{rows.length}</strong> dòng
        kết quả
      </p>

      <div className="lab-card overflow-hidden p-0">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left min-w-[720px]">
            <thead className="bg-lab-soft text-lab-text border-b border-lab-border">
              <tr>
                <th className="px-3 py-2.5 font-semibold font-display">
                  Ngành / chương trình
                </th>
                <th className="px-3 py-2.5 font-semibold font-display">
                  Trường
                </th>
                <th className="px-3 py-2.5 font-semibold font-display">
                  Khối
                </th>
                <th className="px-3 py-2.5 font-semibold font-display whitespace-nowrap">
                  Điểm 2025
                </th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row, i) => (
                <tr
                  key={`${row.school}-${row.major}-${i}`}
                  className="border-b border-lab-border/70 hover:bg-lab-soft/60"
                >
                  <td className="px-3 py-2.5 align-top">
                    <p className="text-lab-text font-medium leading-snug">
                      {row.major}
                    </p>
                    {lane === "all" && (
                      <p className="text-xs text-lab-primary mt-0.5">
                        {row.laneTitle}
                      </p>
                    )}
                    {row.note && (
                      <p className="text-xs text-lab-muted mt-0.5">
                        {row.note}
                      </p>
                    )}
                  </td>
                  <td className="px-3 py-2.5 align-top">
                    <p className="text-lab-text leading-snug flex items-start gap-1.5">
                      <GraduationCap className="w-3.5 h-3.5 mt-0.5 text-lab-secondary shrink-0" />
                      {row.school}
                    </p>
                    <p className="text-xs text-lab-muted mt-1 flex items-center gap-2">
                      <span className="inline-flex items-center gap-0.5">
                        <MapPin className="w-3 h-3" />
                        {row.region}
                      </span>
                      <span>· {row.schoolType}</span>
                    </p>
                  </td>
                  <td className="px-3 py-2.5 align-top text-lab-muted whitespace-nowrap">
                    {row.blocks}
                  </td>
                  <td className="px-3 py-2.5 align-top">
                    <span className="inline-block rounded bg-lab-primary/10 text-lab-primary font-semibold px-2 py-0.5 tabular-nums">
                      {row.score2025}
                    </span>
                  </td>
                </tr>
              ))}
              {rows.length === 0 && (
                <tr>
                  <td
                    colSpan={4}
                    className="px-3 py-8 text-center text-lab-muted"
                  >
                    Không có kết quả khớp. Thử từ khóa hoặc bộ lọc khác.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <p className="mt-4 text-xs text-lab-muted leading-relaxed border border-dashed border-lab-border rounded-lg p-3 bg-lab-surface">
        {SCORE_DISCLAIMER} Tra cứu thêm:{" "}
        <a
          href="https://baochinhphu.vn/cap-nhat-diem-chuan-cua-cac-truong-dai-hoc-2025-102250819160544674.htm"
          target="_blank"
          rel="noreferrer"
          className="text-lab-secondary underline underline-offset-2"
        >
          Báo Điện tử Chính phủ
        </a>
        {" · "}
        <a
          href="https://huongnghiep.hocmai.vn/to-hop-mon-la-gi-danh-sach-tat-ca-cac-to-hop-mon-thi-tot-nghiep-thpt"
          target="_blank"
          rel="noreferrer"
          className="text-lab-secondary underline underline-offset-2"
        >
          Hướng nghiệp HOCMAI
        </a>
        .
      </p>
    </section>
  );
}
