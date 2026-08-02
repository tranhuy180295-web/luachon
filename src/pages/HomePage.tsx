import {
  Brain,
  Compass,
  GraduationCap,
  Scale,
  Target,
} from "lucide-react";
import { useState } from "react";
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
import { Input, Label } from "@/components/ui/input";

const goals = [
  {
    icon: Brain,
    title: "Tự khám phá năng lực, sở thích",
    description: "Hiểu rõ bản thân và khả năng của mình",
  },
  {
    icon: Compass,
    title: "Hiểu rõ mối liên hệ giữa tổ hợp môn và nghề nghiệp tương lai",
    description: "Kết nối học tập với định hướng nghề nghiệp",
  },
  {
    icon: Scale,
    title: "Cân bằng các tác động ngoại cảnh",
    description: "Đánh giá khách quan các yếu tố ảnh hưởng",
  },
  {
    icon: Target,
    title: "Đưa ra quyết định có căn cứ và giảm thiểu sự hối tiếc",
    description: "Ra quyết định sáng suốt cho tương lai",
  },
];

export default function HomePage() {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [school, setSchool] = useState("");

  const handleStart = () => {
    if (!name.trim() || !school.trim()) return;

    localStorage.setItem(
      "studentInfo",
      JSON.stringify({ name: name.trim(), school: school.trim() })
    );
    navigate("/assessment");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-teal-50">
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <div className="text-center mb-8">
          <div className="flex items-center justify-center mb-4">
            <GraduationCap className="w-16 h-16 text-blue-600" />
          </div>
          <h1 className="text-4xl font-bold text-blue-900 mb-2">
            Bộ tiêu chí tự đánh giá
          </h1>
          <h2 className="text-3xl font-bold text-teal-600">LỰA CHỌN THÔNG MINH</h2>
        </div>

        <Card className="mb-8 border-blue-200 shadow-lg">
          <CardHeader className="bg-blue-50">
            <CardTitle className="text-blue-900">Mục tiêu của bộ tiêu chí</CardTitle>
            <CardDescription className="text-lg text-blue-700">
              Giúp học sinh lớp 9
            </CardDescription>
          </CardHeader>
          <CardContent className="pt-6">
            <div className="grid md:grid-cols-2 gap-6">
              {goals.map((goal) => (
                <div key={goal.title} className="flex gap-3">
                  <goal.icon className="w-6 h-6 text-teal-600 flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-medium text-gray-800">{goal.title}</p>
                    <p className="text-sm text-gray-600">{goal.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Alert className="mb-8 bg-amber-50 border-amber-300">
          <AlertDescription className="text-lg text-amber-900">
            <p className="font-bold mb-2">📢 Lời nhắn quan trọng:</p>
            <p>
              Em hãy thành thật với chính mình! Không có câu trả lời nào là
              &quot;đúng&quot; hay &quot;sai&quot;. Bộ tiêu chí này là công cụ
              để <span className="font-bold">GIÚP ĐỠ em</span>, không phải để
              đánh giá em.
            </p>
          </AlertDescription>
        </Alert>

        <Card className="mb-8 shadow-lg">
          <CardHeader>
            <CardTitle className="text-blue-900">Thông tin học sinh</CardTitle>
            <CardDescription>
              Vui lòng điền đầy đủ thông tin để bắt đầu
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="name" className="text-lg">
                Họ và tên học sinh <span className="text-red-500">*</span>
              </Label>
              <Input
                id="name"
                type="text"
                placeholder="Nhập họ và tên đầy đủ"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="text-lg"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="school" className="text-lg">
                Trường <span className="text-red-500">*</span>
              </Label>
              <Input
                id="school"
                type="text"
                placeholder="Nhập tên trường"
                value={school}
                onChange={(e) => setSchool(e.target.value)}
                className="text-lg"
              />
            </div>
            <Button
              onClick={handleStart}
              disabled={!name.trim() || !school.trim()}
              className="w-full text-lg py-6 bg-gradient-to-r from-blue-600 to-teal-600 hover:from-blue-700 hover:to-teal-700"
              size="lg"
            >
              Bắt đầu tự đánh giá
            </Button>
          </CardContent>
        </Card>

        <div className="text-center text-gray-600">
          <p className="text-sm">
            Thời gian hoàn thành dự kiến: 10-15 phút | 27 câu hỏi
          </p>
        </div>
      </div>
    </div>
  );
}
