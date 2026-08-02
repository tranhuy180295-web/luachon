import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { ACTION_STEPS, LAB_FAQS } from "@/data/subjectLab";

export function FaqActions() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="space-y-10">
      <div>
        <p className="lab-kicker">Câu hỏi thường gặp</p>
        <h2 className="lab-heading">Giải đáp nhanh</h2>
        <div className="space-y-2 mt-4">
          {LAB_FAQS.map((faq, index) => {
            const open = openIndex === index;
            return (
              <div key={faq.question} className="lab-card p-0 overflow-hidden">
                <button
                  type="button"
                  className="w-full flex items-center justify-between gap-4 px-4 py-3.5 text-left"
                  onClick={() => setOpenIndex(open ? null : index)}
                >
                  <span className="font-medium text-lab-text text-[0.95rem]">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-lab-primary shrink-0 transition-transform ${
                      open ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {open && (
                  <div className="px-4 pb-3.5 text-sm text-lab-muted leading-relaxed border-t border-lab-border pt-3">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      <div>
        <p className="lab-kicker">Checklist</p>
        <h2 className="lab-heading">Hành động cuối cùng</h2>
        <p className="lab-lead mb-4">
          Những việc em nên làm để đưa ra quyết định sáng suốt.
        </p>
        <div className="space-y-2.5">
          {ACTION_STEPS.map((step) => (
            <div key={step.number} className="lab-card flex gap-3.5">
              <div className="shrink-0 w-9 h-9 rounded-md bg-lab-secondary text-white font-display font-semibold text-sm flex items-center justify-center">
                {step.number}
              </div>
              <div>
                <h4 className="font-semibold text-lab-text mb-0.5 text-[0.95rem]">
                  {step.title}
                </h4>
                <p className="text-sm text-lab-muted leading-relaxed">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
