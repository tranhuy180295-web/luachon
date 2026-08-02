import {
  ArrowRight,
  Award,
  Download,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Bar,
  BarChart,
  CartesianGrid,
  PolarAngleAxis,
  PolarGrid,
  PolarRadiusAxis,
  Radar,
  RadarChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { MobileChartTip } from "@/components/MobileChartTip";
import {
  PillarSection,
  ResultSeparator,
  ScoreCard,
} from "@/components/ResultComponents";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  calculateScores,
  getInterpretation,
  getScenario,
  getSuggestedBlocks,
} from "@/lib/scoring";
import type { Answer, CategoryScores, StudentInfo } from "@/types";

export default function ResultsPage() {
  const navigate = useNavigate();
  const [student, setStudent] = useState<StudentInfo | null>(null);
  const [scores, setScores] = useState<CategoryScores | null>(null);

  useEffect(() => {
    const studentRaw = localStorage.getItem("studentInfo");
    const answersRaw = localStorage.getItem("assessmentAnswers");

    if (!studentRaw || !answersRaw) {
      navigate("/");
      return;
    }

    setStudent(JSON.parse(studentRaw));
    const answers: Answer[] = JSON.parse(answersRaw);
    setScores(calculateScores(answers));
  }, [navigate]);

  if (!scores || !student) return null;

  const scenario = getScenario(scores);
  const suggestedBlocks = getSuggestedBlocks(scores);

  const radarData = [
    { category: "Tư duy Tự nhiên", value: scores.CP_TN, fullMark: 20 },
    { category: "Tư duy Xã hội", value: scores.CP_XH, fullMark: 20 },
    { category: "Định hướng nghề", value: scores.CA, fullMark: 25 },
    { category: "Giá trị XH", value: scores.SV, fullMark: 25 },
    { category: "Chiến lược điểm", value: scores.SC, fullMark: 20 },
    { category: "Ảnh hưởng XH", value: scores.SO, fullMark: 25 },
  ];

  const barData = [
    { name: "Tư duy Tự nhiên", điểm: scores.CP_TN, max: 20 },
    { name: "Tư duy Xã hội", điểm: scores.CP_XH, max: 20 },
    { name: "Định hướng nghề", điểm: scores.CA, max: 25 },
    { name: "Giá trị XH", điểm: scores.SV, max: 25 },
    { name: "Chiến lược điểm", điểm: scores.SC, max: 20 },
    { name: "Ảnh hưởng XH", điểm: scores.SO, max: 25 },
  ];

  const handleDownload = () => {
    alert("Tính năng tải báo cáo PDF sẽ được triển khai trong phiên bản đầy đủ.");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-teal-50">
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        <div className="text-center mb-8">
          <Award className="w-16 h-16 text-blue-600 mx-auto mb-4" />
          <h1 className="text-4xl font-bold text-blue-900 mb-2">
            Kết quả Tự đánh giá
          </h1>
          <p className="text-xl text-gray-700">
            Học sinh:{" "}
            <span className="font-semibold text-blue-700">{student.name}</span>
          </p>
          <p className="text-lg text-gray-600">Trường: {student.school}</p>
        </div>

        <MobileChartTip />

        <Card className="mb-8 border-2 shadow-lg overflow-hidden">
          <CardHeader className={`text-center ${scenario.color}`}>
            <div className="mx-auto mb-2">
              <Sparkles className="w-12 h-12 text-white mx-auto" />
            </div>
            <CardTitle className="text-3xl font-bold text-white">
              {scenario.title}
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-6 bg-white">
            <p className="text-lg text-center text-gray-800 leading-relaxed">
              {scenario.description}
            </p>
          </CardContent>
        </Card>

        <Card className="mb-8 shadow-lg">
          <CardHeader className="bg-gradient-to-r from-blue-600 to-teal-600 text-white">
            <CardTitle className="text-2xl">Tổng quan điểm số</CardTitle>
            <CardDescription className="text-blue-100">
              Biểu đồ tổng hợp các trụ cột đánh giá
            </CardDescription>
          </CardHeader>
          <CardContent className="pt-6">
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-center font-semibold text-gray-700 mb-4">
                  Biểu đồ Radar - Năng lực tổng quan
                </h3>
                <ResponsiveContainer width="100%" height={300}>
                  <RadarChart data={radarData}>
                    <PolarGrid />
                    <PolarAngleAxis dataKey="category" tick={{ fontSize: 11 }} />
                    <PolarRadiusAxis angle={90} domain={[0, 25]} />
                    <Radar
                      name="Điểm của em"
                      dataKey="value"
                      stroke="#2563eb"
                      fill="#3b82f6"
                      fillOpacity={0.6}
                    />
                  </RadarChart>
                </ResponsiveContainer>
              </div>
              <div>
                <h3 className="text-center font-semibold text-gray-700 mb-4">
                  Biểu đồ Cột - So sánh điểm số
                </h3>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={barData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis
                      dataKey="name"
                      angle={-15}
                      textAnchor="end"
                      height={80}
                      tick={{ fontSize: 10 }}
                    />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="điểm" fill="#0d9488" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <ResultSeparator />

            <div className="grid md:grid-cols-3 gap-4">
              <ScoreCard label="Tư duy Tự nhiên" score={scores.CP_TN} max={20} />
              <ScoreCard label="Tư duy Xã hội" score={scores.CP_XH} max={20} />
              <ScoreCard label="Định hướng nghề nghiệp" score={scores.CA} max={25} />
              <ScoreCard label="Giá trị xã hội" score={scores.SV} max={25} />
              <ScoreCard label="Chiến lược điểm số" score={scores.SC} max={20} />
              <ScoreCard label="Ảnh hưởng xã hội" score={scores.SO} max={25} />
            </div>
          </CardContent>
        </Card>

        <Card className="mb-8 shadow-lg">
          <CardHeader className="bg-blue-50">
            <CardTitle className="text-2xl text-blue-900">
              Diễn giải chi tiết
            </CardTitle>
            <CardDescription className="text-lg">
              Phân tích ý nghĩa của các điểm số
            </CardDescription>
          </CardHeader>
          <CardContent className="pt-6 space-y-6">
            <PillarSection
              title="Trụ cột 1: Con người và năng lực của em"
              pillars={[
                {
                  subtitle: "Tư duy Tự nhiên (CP_TN)",
                  interpretation: getInterpretation("CP_TN", scores.CP_TN),
                  score: scores.CP_TN,
                  max: 20,
                },
                {
                  subtitle: "Tư duy Xã hội & Nghệ thuật (CP_XH)",
                  interpretation: getInterpretation("CP_XH", scores.CP_XH),
                  score: scores.CP_XH,
                  max: 20,
                },
              ]}
            />
            <ResultSeparator />
            <PillarSection
              title="Trụ cột 2: Tầm nhìn tương lai của em"
              pillars={[
                {
                  subtitle: "Định hướng nghề nghiệp (CA)",
                  interpretation: getInterpretation("CA", scores.CA),
                  score: scores.CA,
                  max: 25,
                },
              ]}
            />
            <ResultSeparator />
            <PillarSection
              title="Trụ cột 3: Giá trị và xu hướng xã hội"
              pillars={[
                {
                  subtitle: "Giá trị xã hội (SV)",
                  interpretation: getInterpretation("SV", scores.SV),
                  score: scores.SV,
                  max: 25,
                },
              ]}
            />
            <ResultSeparator />
            <PillarSection
              title="Trụ cột 4: Chiến lược học tập"
              pillars={[
                {
                  subtitle: "Cơ hội ghi điểm (SC)",
                  interpretation: getInterpretation("SC", scores.SC),
                  score: scores.SC,
                  max: 20,
                },
              ]}
            />
            <ResultSeparator />
            <PillarSection
              title="Trụ cột 5: Môi trường và tác động ngoại cảnh"
              pillars={[
                {
                  subtitle: "Ảnh hưởng xã hội (SO)",
                  interpretation: getInterpretation("SO", scores.SO),
                  score: scores.SO,
                  max: 25,
                },
              ]}
            />
          </CardContent>
        </Card>

        <Card className="mb-8 shadow-lg border-2 border-teal-300">
          <CardHeader className="bg-gradient-to-r from-teal-600 to-blue-600 text-white">
            <CardTitle className="text-2xl flex items-center gap-2">
              <TrendingUp className="w-6 h-6" />
              Gợi ý Khối thi phù hợp
            </CardTitle>
            <CardDescription className="text-blue-100 text-lg">
              Dựa trên kết quả đánh giá của em
            </CardDescription>
          </CardHeader>
          <CardContent className="pt-6">
            <p className="text-lg mb-4">
              Các <strong>khối thi được đề xuất</strong> cho em:
            </p>
            <div className="flex gap-4 mb-6 flex-wrap">
              {suggestedBlocks.map((block) => (
                <Badge
                  key={block}
                  variant="outline"
                  className="text-2xl py-3 px-6 bg-teal-100 text-teal-800 border-teal-600"
                >
                  Khối {block}
                </Badge>
              ))}
            </div>
            <Button
              onClick={() => navigate("/career-hub")}
              size="lg"
              className="w-full bg-gradient-to-r from-teal-600 to-blue-600 hover:from-teal-700 hover:to-blue-700"
            >
              Vào Lab Tổ hợp môn
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </CardContent>
        </Card>

        <div className="flex flex-col sm:flex-row gap-4">
          <Button
            onClick={handleDownload}
            variant="outline"
            size="lg"
            className="flex-1 border-blue-600 text-blue-600 hover:bg-blue-50"
          >
            <Download className="w-5 h-5 mr-2" />
            Tải báo cáo kết quả về máy (File PDF)
          </Button>
          <Button
            onClick={() => navigate("/")}
            variant="outline"
            size="lg"
            className="flex-1"
          >
            Làm lại bài đánh giá
          </Button>
        </div>
      </div>
    </div>
  );
}
