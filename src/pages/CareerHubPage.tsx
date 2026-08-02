import { ArrowLeft, BookOpen, Lightbulb, School } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { BlockExplorer } from "@/components/subject-lab/BlockExplorer";
import { CareerMap } from "@/components/subject-lab/CareerMap";
import { FaqActions } from "@/components/subject-lab/FaqActions";
import { Grade10Groups } from "@/components/subject-lab/Grade10Groups";
import { MatchResults } from "@/components/subject-lab/MatchResults";
import { SubjectPicker } from "@/components/subject-lab/SubjectPicker";
import { UniversityGuide } from "@/components/subject-lab/UniversityGuide";
import { Button } from "@/components/ui/button";
import {
  ELECTIVE_SUBJECTS,
  MANDATORY_SUBJECTS,
  type ElectiveSubjectId,
} from "@/data/subjectLab";
import { calculateScores, getSuggestedBlocks } from "@/lib/scoring";
import { matchSubjectsToBlocks } from "@/lib/subjectMatch";
import type { Answer } from "@/types";

export default function CareerHubPage() {
  const navigate = useNavigate();
  const [suggestedBlocks, setSuggestedBlocks] = useState<string[]>([]);
  const [selected, setSelected] = useState<ElectiveSubjectId[]>([]);

  useEffect(() => {
    const answersRaw = localStorage.getItem("assessmentAnswers");
    if (!answersRaw) {
      navigate("/");
      return;
    }

    const answers: Answer[] = JSON.parse(answersRaw);
    const scores = calculateScores(answers);
    setSuggestedBlocks(getSuggestedBlocks(scores));
  }, [navigate]);

  const matchResult = useMemo(
    () => matchSubjectsToBlocks(selected, suggestedBlocks),
    [selected, suggestedBlocks]
  );

  const ready = selected.length === 4;

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="lab-shell">
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        <Button
          onClick={() => navigate("/results")}
          variant="outline"
          className="mb-8 border-lab-border bg-lab-surface text-lab-text hover:bg-lab-soft hover:text-lab-primary"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Quay lại kết quả
        </Button>

        <header className="relative min-h-[58vh] flex flex-col justify-center mb-14 border-b border-lab-border pb-12">
          <p className="lab-kicker tracking-[0.14em]">Lựa chọn thông minh</p>
          <h1 className="font-display text-3xl sm:text-4xl md:text-[2.75rem] font-semibold text-lab-text leading-tight max-w-2xl">
            Lab Tổ hợp môn
          </h1>
          <p className="mt-4 text-base md:text-[1.05rem] text-lab-muted max-w-xl leading-relaxed">
            Chọn 4 môn tự chọn, đối chiếu khối thi, bản đồ nghề và điểm chuẩn
            đại học – cao đẳng 2025 — dành cho học sinh lớp 9.
          </p>
          <div className="mt-7 flex flex-wrap gap-2.5">
            <Button
              size="lg"
              onClick={() => scrollTo("picker")}
              className="bg-lab-primary text-white hover:bg-lab-primary/90 font-semibold rounded-md px-5"
            >
              Bắt đầu chọn môn
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={() => scrollTo("gdpt")}
              className="border-lab-border bg-lab-surface text-lab-text hover:bg-lab-soft rounded-md"
            >
              <BookOpen className="w-4 h-4 mr-2" />
              GDPT 2018
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={() => scrollTo("university-guide")}
              className="border-lab-border bg-lab-surface text-lab-text hover:bg-lab-soft rounded-md"
            >
              <School className="w-4 h-4 mr-2" />
              Trường & điểm 2025
            </Button>
          </div>

          {suggestedBlocks.length > 0 && (
            <div className="mt-8 inline-flex items-start gap-3 rounded-lg border border-lab-primary/25 bg-lab-primary/5 px-4 py-3 max-w-xl">
              <Lightbulb className="w-5 h-5 text-lab-primary shrink-0 mt-0.5" />
              <p className="text-sm text-lab-muted leading-relaxed">
                Từ bài tự đánh giá, Lab đề xuất{" "}
                <strong className="text-lab-primary">
                  Khối {suggestedBlocks.join(", ")}
                </strong>
                . Hãy đối chiếu với 4 môn em định chọn.
              </p>
            </div>
          )}
        </header>

        <section id="gdpt" className="scroll-mt-8 mb-14 grid lg:grid-cols-2 gap-4">
          <div className="lab-card">
            <h2 className="font-display text-xl font-semibold text-lab-text mb-1.5">
              8 môn & hoạt động bắt buộc
            </h2>
            <p className="text-sm text-lab-muted mb-3">
              Học xuyên suốt THPT — không nằm trong nhóm 4 môn tự chọn.
            </p>
            <ul className="grid sm:grid-cols-2 gap-1.5">
              {MANDATORY_SUBJECTS.map((name) => (
                <li
                  key={name}
                  className="rounded-md bg-lab-soft border border-lab-border px-2.5 py-1.5 text-sm text-lab-text"
                >
                  {name}
                </li>
              ))}
            </ul>
          </div>
          <div className="lab-card border-lab-secondary/30">
            <h2 className="font-display text-xl font-semibold text-lab-text mb-1.5">
              Chọn đúng 4 trong 9 môn
            </h2>
            <p className="text-sm text-lab-muted mb-3">
              Lựa chọn từ lớp 10 thường gắn suốt 3 năm và ảnh hưởng môn thi tốt
              nghiệp THPT.
            </p>
            <ul className="grid sm:grid-cols-2 gap-1.5">
              {ELECTIVE_SUBJECTS.map((s) => (
                <li
                  key={s.id}
                  className="rounded-md bg-lab-soft border border-lab-border px-2.5 py-1.5 text-sm text-lab-text"
                >
                  {s.name}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <div className="mb-14">
          <SubjectPicker selected={selected} onChange={setSelected} />
        </div>

        <div className="mb-14">
          <MatchResults result={matchResult} ready={ready} />
        </div>

        <div className="mb-14">
          <Grade10Groups selected={selected} onApply={setSelected} />
        </div>

        <div className="mb-14">
          <CareerMap />
        </div>

        <div className="mb-14">
          <UniversityGuide />
        </div>

        <div className="mb-14">
          <BlockExplorer suggestedBlocks={suggestedBlocks} />
        </div>

        <div className="mb-10">
          <FaqActions />
        </div>

        <div className="text-center pb-6 border-t border-lab-border pt-8">
          <p className="font-display text-lab-primary text-base mb-4">
            Chúc em tự tin với quyết định của mình.
          </p>
          <Button
            onClick={() => navigate("/results")}
            variant="outline"
            size="lg"
            className="border-lab-border bg-lab-surface text-lab-text hover:bg-lab-soft"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Quay lại kết quả đánh giá
          </Button>
        </div>
      </div>
    </div>
  );
}
