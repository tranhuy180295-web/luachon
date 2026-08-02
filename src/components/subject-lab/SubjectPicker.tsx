import { Pin } from "lucide-react";
import {
  ELECTIVE_SUBJECTS,
  type ElectiveSubjectId,
} from "@/data/subjectLab";

interface SubjectPickerProps {
  selected: ElectiveSubjectId[];
  onChange: (next: ElectiveSubjectId[]) => void;
}

export function SubjectPicker({ selected, onChange }: SubjectPickerProps) {
  const toggle = (id: ElectiveSubjectId) => {
    if (selected.includes(id)) {
      onChange(selected.filter((s) => s !== id));
      return;
    }
    if (selected.length >= 4) return;
    onChange([...selected, id]);
  };

  const clear = () => onChange([]);

  return (
    <section id="picker" className="scroll-mt-8">
      <div className="flex flex-wrap items-end justify-between gap-4 mb-5">
        <div>
          <p className="lab-kicker">Bước 1 · Chọn môn</p>
          <h2 className="lab-heading">Chọn đúng 4 môn tự chọn</h2>
          <p className="lab-lead">
            Ngoài các môn bắt buộc, hãy chọn 4 môn em tự tin hoặc yêu thích.
            Khi đủ 4 môn, Lab đối chiếu khối thi và ngành phù hợp.
          </p>
        </div>
        <div
          className={`flex items-center gap-3 rounded-lg border px-4 py-2.5 bg-lab-surface ${
            selected.length === 4
              ? "border-lab-primary lab-count-pulse"
              : "border-lab-border"
          }`}
        >
          <span className="font-display text-2xl font-semibold text-lab-primary tabular-nums">
            {selected.length}
            <span className="text-lab-muted text-base font-normal">/4</span>
          </span>
          {selected.length > 0 && (
            <button
              type="button"
              onClick={clear}
              className="text-sm text-lab-muted hover:text-lab-secondary transition-colors"
            >
              Xóa
            </button>
          )}
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        {ELECTIVE_SUBJECTS.map((subject) => {
          const active = selected.includes(subject.id);
          const locked = !active && selected.length >= 4;

          return (
            <button
              key={subject.id}
              type="button"
              disabled={locked}
              onClick={() => toggle(subject.id)}
              className={`relative text-left rounded-lg border p-3.5 transition-all duration-200 ${
                active
                  ? "lab-tile-snap border-lab-primary bg-lab-primary text-white shadow-sm"
                  : locked
                    ? "border-lab-border/60 bg-lab-soft text-lab-muted/50 cursor-not-allowed"
                    : "border-lab-border bg-lab-surface hover:border-lab-primary hover:bg-lab-soft"
              }`}
            >
              {active && (
                <Pin className="absolute top-2.5 right-2.5 w-3.5 h-3.5 text-white/90" />
              )}
              <span
                className={`font-display text-base font-semibold block ${
                  active ? "text-white" : "text-lab-text"
                }`}
              >
                {subject.shortName}
              </span>
              <span
                className={`text-sm mt-0.5 block ${
                  active ? "text-white/90" : "text-lab-muted"
                }`}
              >
                {subject.name}
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
