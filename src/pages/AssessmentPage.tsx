import { ArrowLeft, ArrowRight, CheckCircle } from "lucide-react";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Label } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
  BLOCK_LABELS,
  GOOGLE_SHEET_URL,
  QUESTIONS,
  RATING_OPTIONS,
} from "@/data";
import { getSuggestedBlocks, sumRange } from "@/lib/scoring";
import type { Answer, AssessmentSection } from "@/types";

const sections: AssessmentSection[] = [
  {
    title: "Trụ cột 1: Con người và năng lực của em",
    subtitle: "Nhóm Tư duy Tự nhiên (CP_TN)",
    questions: QUESTIONS.slice(0, 4),
  },
  {
    title: "Trụ cột 1: Con người và năng lực của em",
    subtitle: "Nhóm Tư duy Xã hội và Nghệ thuật (CP_XH)",
    questions: QUESTIONS.slice(4, 8),
  },
  {
    title: "Trụ cột 2: Tầm nhìn tương lai của em",
    subtitle: "Định hướng nghề nghiệp (CA)",
    questions: QUESTIONS.slice(8, 13),
  },
  {
    title: "Trụ cột 3: Giá trị và xu hướng xã hội",
    subtitle: "Giá trị xã hội (SV)",
    questions: QUESTIONS.slice(13, 18),
  },
  {
    title: "Trụ cột 4: Chiến lược học tập",
    subtitle: "Cơ hội ghi điểm (SC)",
    questions: QUESTIONS.slice(18, 22),
  },
  {
    title: "Trụ cột 5: Môi trường và tác động ngoại cảnh",
    subtitle: "Ảnh hưởng xã hội (SO)",
    questions: QUESTIONS.slice(22, 27),
  },
];

export default function AssessmentPage() {
  const navigate = useNavigate();
  const [answers, setAnswers] = useState<Answer[]>([]);
  const [currentSection, setCurrentSection] = useState(0);

  useEffect(() => {
    if (!localStorage.getItem("studentInfo")) {
      navigate("/");
    }
  }, [navigate]);

  const currentQuestions = sections[currentSection].questions;
  const sectionProgress = ((currentSection + 1) / sections.length) * 100;

  const getAnswer = (questionId: number) =>
    answers.find((a) => a.questionId === questionId)?.value;

  const handleAnswer = (questionId: number, value: number) => {
    setAnswers((prev) => {
      const existing = prev.find((a) => a.questionId === questionId);
      if (existing) {
        return prev.map((a) =>
          a.questionId === questionId ? { ...a, value } : a
        );
      }
      return [...prev, { questionId, value }];
    });
  };

  const isSectionComplete = () =>
    currentQuestions.every((q) => getAnswer(q.id) !== undefined);

  const goNext = () => {
    if (currentSection < sections.length - 1) {
      setCurrentSection((s) => s + 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const goPrev = () => {
    if (currentSection > 0) {
      setCurrentSection((s) => s - 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handleComplete = async () => {
    localStorage.setItem("assessmentAnswers", JSON.stringify(answers));

    let hoTen = "";
    let truong = "";
    const studentRaw =
      localStorage.getItem("studentInfo") ||
      localStorage.getItem("user") ||
      localStorage.getItem("student");

    if (studentRaw) {
      try {
        const parsed = JSON.parse(studentRaw);
        hoTen = parsed.hoTen || parsed.name || parsed.fullName || "";
        truong = parsed.truong || parsed.school || "";
      } catch {
        hoTen = studentRaw;
      }
    }

    if (!hoTen) hoTen = localStorage.getItem("hoTen") || localStorage.getItem("name") || "";
    if (!truong) truong = localStorage.getItem("truong") || localStorage.getItem("school") || "";

    const tuDuyTN = sumRange(answers, 1, 4);
    const tuDuyXH = sumRange(answers, 5, 8);
    const dinhHuongNghe = sumRange(answers, 9, 13);
    const giaTriXH = sumRange(answers, 14, 18);
    const chienLuoc = sumRange(answers, 19, 22);
    const anhHuongXH = sumRange(answers, 23, 27);

    const scores = {
      CP_TN: tuDuyTN,
      CP_XH: tuDuyXH,
      CA: dinhHuongNghe,
      SC: chienLuoc,
    };
    const blocks = getSuggestedBlocks({ ...scores, SV: giaTriXH, SO: anhHuongXH });
    const khoiDeXuat =
      blocks.length > 0
        ? blocks.map((b) => BLOCK_LABELS[b] || `Khối ${b}`).join(", ")
        : "Khối D01 (Toán, Văn, Anh), Khối A01 (Toán, Lý, Anh)";

    const params = new URLSearchParams();
    params.append("hoTen", String(hoTen));
    params.append("truong", String(truong));
    params.append("tuDuyTN", String(tuDuyTN));
    params.append("tuDuyXH", String(tuDuyXH));
    params.append("dinhHuongNghe", String(dinhHuongNghe));
    params.append("giaTriXH", String(giaTriXH));
    params.append("chienLuoc", String(chienLuoc));
    params.append("anhHuongXH", String(anhHuongXH));
    params.append("khoiDeXuat", khoiDeXuat);

    try {
      await fetch(GOOGLE_SHEET_URL, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: params.toString(),
      });
    } catch (error) {
      console.error("Lỗi khi gửi dữ liệu:", error);
    }

    navigate("/results");
  };

  const answeredCount = answers.length;
  const totalQuestions = QUESTIONS.length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-teal-50">
      <div className="container mx-auto px-4 py-8 max-w-5xl">
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-blue-900 mb-2">
            Khảo sát tự đánh giá
          </h1>
          <p className="text-gray-600">
            Đã trả lời: {answeredCount}/{totalQuestions} câu hỏi
          </p>
          <Progress value={(answeredCount / totalQuestions) * 100} className="mt-2" />
        </div>

        <Alert className="mb-6 bg-blue-50 border-blue-300">
          <AlertDescription className="text-blue-900">
            📝 <strong>Hướng dẫn:</strong> Học sinh đọc kỹ từng câu hỏi và đánh
            giá mức độ phù hợp với bản thân. Hãy chọn câu trả lời thể hiện chính
            xác nhất cảm nhận của em.
          </AlertDescription>
        </Alert>

        <div className="mb-6">
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm font-medium text-gray-700">
              Phần {currentSection + 1} / {sections.length}
            </p>
            <p className="text-sm text-gray-600">
              {Math.round(sectionProgress)}% hoàn thành
            </p>
          </div>
          <Progress value={sectionProgress} />
        </div>

        <Card className="mb-6 shadow-lg">
          <CardHeader className="bg-gradient-to-r from-blue-600 to-teal-600 text-white">
            <CardTitle className="text-2xl">
              {sections[currentSection].title}
            </CardTitle>
            <CardDescription className="text-blue-100 text-lg">
              {sections[currentSection].subtitle}
            </CardDescription>
          </CardHeader>
          <CardContent className="pt-6 space-y-8">
            {currentQuestions.map((question) => (
              <div
                key={question.id}
                className="p-6 bg-white border border-gray-200 rounded-lg shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="flex gap-3 mb-4">
                  <div className="flex-shrink-0">
                    <div className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold">
                      {question.id}
                    </div>
                  </div>
                  <p className="text-lg text-gray-800 leading-relaxed">
                    {question.text}
                  </p>
                </div>

                <RadioGroup
                  value={getAnswer(question.id)?.toString()}
                  onValueChange={(v) => handleAnswer(question.id, parseInt(v))}
                  className="space-y-3 ml-11"
                >
                  {RATING_OPTIONS.map((option) => (
                    <div
                      key={option.value}
                      className="flex items-start space-x-3 p-3 rounded-lg hover:bg-blue-50 transition-colors"
                    >
                      <RadioGroupItem
                        value={option.value.toString()}
                        id={`q${question.id}-opt${option.value}`}
                        className="mt-1"
                      />
                      <Label
                        htmlFor={`q${question.id}-opt${option.value}`}
                        className="flex-1 cursor-pointer text-base leading-relaxed"
                      >
                        {option.label}
                      </Label>
                    </div>
                  ))}
                </RadioGroup>

                {getAnswer(question.id) && (
                  <div className="ml-11 mt-3 flex items-center gap-2 text-green-600">
                    <CheckCircle className="w-4 h-4" />
                    <span className="text-sm">Đã trả lời</span>
                  </div>
                )}
              </div>
            ))}
          </CardContent>
        </Card>

        <div className="flex items-center justify-between gap-4">
          <Button
            onClick={goPrev}
            disabled={currentSection === 0}
            variant="outline"
            size="lg"
            className="min-w-32"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Quay lại
          </Button>

          <div className="text-center">
            {!isSectionComplete() && (
              <p className="text-sm text-amber-600">
                Vui lòng trả lời tất cả câu hỏi trong phần này
              </p>
            )}
          </div>

          {currentSection < sections.length - 1 ? (
            <Button
              onClick={goNext}
              disabled={!isSectionComplete()}
              size="lg"
              className="min-w-32 bg-blue-600 hover:bg-blue-700"
            >
              Tiếp theo
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          ) : (
            <Button
              onClick={handleComplete}
              disabled={answeredCount !== totalQuestions}
              size="lg"
              className="min-w-48 bg-gradient-to-r from-green-600 to-teal-600 hover:from-green-700 hover:to-teal-700"
            >
              Hoàn thành & Xem kết quả
              <CheckCircle className="w-4 h-4 ml-2" />
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
