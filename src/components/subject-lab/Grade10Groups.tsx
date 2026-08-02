import {
  ELECTIVE_SUBJECTS,
  GRADE10_GROUPS,
  type ElectiveSubjectId,
} from "@/data/subjectLab";
import { setsEqual } from "@/lib/subjectMatch";

interface Grade10GroupsProps {
  selected: ElectiveSubjectId[];
  onApply: (subjects: ElectiveSubjectId[]) => void;
}

function subjectLabel(id: ElectiveSubjectId): string {
  return ELECTIVE_SUBJECTS.find((s) => s.id === id)?.shortName ?? id;
}

export function Grade10Groups({ selected, onApply }: Grade10GroupsProps) {
  return (
    <section>
      <p className="lab-kicker">Tổ hợp điển hình</p>
      <h2 className="lab-heading">8 nhóm tổ hợp phổ biến ở trường THPT</h2>
      <p className="lab-lead mb-5">
        Nhiều trường chỉ mở khoảng 5–8 tổ hợp. Chạm một nhóm để gắn sẵn 4 môn
        tương ứng.
      </p>

      <div className="grid md:grid-cols-2 gap-3">
        {GRADE10_GROUPS.map((group) => {
          const active = setsEqual(selected, group.subjects);
          return (
            <button
              key={group.id}
              type="button"
              onClick={() => onApply([...group.subjects])}
              className={`text-left lab-card transition-all ${
                active
                  ? "border-lab-primary ring-1 ring-lab-primary/30"
                  : "hover:border-lab-secondary/50"
              }`}
            >
              <div className="flex items-center gap-3 mb-2">
                <span className="font-display text-xl font-semibold text-lab-primary tabular-nums">
                  {String(group.id).padStart(2, "0")}
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {group.subjects.map((id) => (
                    <span
                      key={id}
                      className="rounded bg-lab-soft px-2 py-0.5 text-xs text-lab-text border border-lab-border"
                    >
                      {subjectLabel(id)}
                    </span>
                  ))}
                </div>
              </div>
              <p className="text-sm text-lab-muted leading-relaxed">
                {group.direction}
              </p>
            </button>
          );
        })}
      </div>
    </section>
  );
}
