import { CAREER_MAP_LANES } from "@/data/subjectLab";

export function CareerMap() {
  return (
    <section id="career-map" className="scroll-mt-8">
      <p className="lab-kicker">Bản đồ nghề</p>
      <h2 className="lab-heading">Môn lựa chọn nối với nghề tương lai</h2>
      <p className="lab-lead mb-5">
        Bốn làn đường chính. Bên dưới mỗi làn có bảng trường–ngành–điểm chuẩn
        2025 tương ứng.
      </p>

      <div className="grid md:grid-cols-2 gap-3">
        {CAREER_MAP_LANES.map((lane, index) => (
          <article key={lane.id} className="lab-card">
            <p
              className={`text-xs font-semibold uppercase tracking-wider mb-1.5 ${
                index % 2 === 0 ? "text-lab-primary" : "text-lab-secondary"
              }`}
            >
              Khối {lane.blocks}
            </p>
            <h3 className="font-display text-lg font-semibold text-lab-text mb-1.5">
              {lane.title}
            </h3>
            <p className="text-sm text-lab-muted mb-3">
              Phù hợp khi chọn:{" "}
              <strong className="text-lab-text font-medium">
                {lane.subjectHint}
              </strong>
            </p>
            <div className="flex flex-wrap gap-1.5">
              {lane.careers.map((career) => (
                <span
                  key={career}
                  className="rounded bg-lab-soft border border-lab-border px-2 py-0.5 text-xs text-lab-text"
                >
                  {career}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
