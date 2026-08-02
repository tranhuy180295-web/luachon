import { Briefcase, CheckCircle2, Sparkles } from "lucide-react";
import type { SubjectMatchResult } from "@/lib/subjectMatch";

interface MatchResultsProps {
  result: SubjectMatchResult;
  ready: boolean;
}

export function MatchResults({ result, ready }: MatchResultsProps) {
  if (!ready) {
    return (
      <div className="lab-card border-dashed text-center py-10">
        <Sparkles className="w-7 h-7 mx-auto mb-3 text-lab-primary/70" />
        <p className="font-display text-lg text-lab-text">
          Chọn đủ 4 môn để xem gợi ý khối thi
        </p>
        <p className="mt-1.5 text-sm text-lab-muted">
          Lab sẽ đối chiếu tổ hợp xét tuyển và nhóm ngành phù hợp.
        </p>
      </div>
    );
  }

  return (
    <div className="lab-reveal space-y-5">
      <div>
        <p className="lab-kicker">Kết quả đối chiếu</p>
        <h2 className="lab-heading">Khối thi & ngành khớp với em</h2>
        <p className="lab-lead">
          Dựa trên: {result.selectedNames.join(" · ")}
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-3">
        {result.blocks.map((item) => (
          <div key={item.block.id} className="lab-card">
            <div className="flex items-start justify-between gap-3 mb-3">
              <div>
                <span className="inline-flex items-center rounded-md bg-lab-primary/10 text-lab-primary px-2 py-0.5 text-sm font-semibold">
                  {item.block.name}
                </span>
                <p className="mt-1.5 text-lab-text text-sm font-medium">
                  {item.block.type}
                </p>
              </div>
              {item.overlapsAssessment && (
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-lab-primary bg-lab-primary/10 rounded-full px-2 py-1">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  Khớp đánh giá
                </span>
              )}
            </div>
            <ul className="space-y-1.5">
              {item.matchedCombinations.slice(0, 4).map((combo) => (
                <li
                  key={combo.text}
                  className="text-sm text-lab-muted border-l-2 border-lab-secondary/60 pl-2.5"
                >
                  {combo.text}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {result.careerHints.length > 0 && (
        <div className="lab-card">
          <h3 className="font-display text-lg font-semibold text-lab-text flex items-center gap-2 mb-3">
            <Briefcase className="w-4 h-4 text-lab-secondary" />
            Nhóm ngành định hướng
          </h3>
          <div className="flex flex-wrap gap-2">
            {result.careerHints.map((hint) => (
              <span
                key={hint}
                className="rounded-md border border-lab-border bg-lab-soft px-2.5 py-1 text-sm text-lab-text"
              >
                {hint}
              </span>
            ))}
          </div>
        </div>
      )}

      {result.topCombinations.length > 0 && (
        <div>
          <h3 className="font-display text-lg font-semibold text-lab-text mb-3">
            Tổ hợp xét tuyển gần nhất
          </h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
            {result.topCombinations.map((combo) => (
              <div key={`${combo.blockId}-${combo.text}`} className="lab-card p-3">
                <p className="text-xs text-lab-secondary font-semibold mb-1">
                  {combo.blockName} · khớp {combo.score}
                </p>
                <p className="text-sm text-lab-text leading-snug">{combo.text}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
