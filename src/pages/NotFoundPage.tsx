import { Home, SearchX } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function NotFoundPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-teal-50 flex items-center justify-center">
      <div className="container mx-auto px-4 max-w-2xl">
        <Card className="shadow-lg">
          <CardHeader className="text-center">
            <SearchX className="w-16 h-16 text-blue-600 mx-auto mb-4" />
            <CardTitle className="text-3xl text-blue-900">
              Không tìm thấy trang
            </CardTitle>
            <CardDescription className="text-lg">
              Trang bạn đang tìm kiếm không tồn tại hoặc đã bị di chuyển.
            </CardDescription>
          </CardHeader>
          <CardContent className="text-center">
            <Button
              onClick={() => navigate("/")}
              size="lg"
              className="bg-gradient-to-r from-blue-600 to-teal-600 hover:from-blue-700 hover:to-teal-700"
            >
              <Home className="w-5 h-5 mr-2" />
              Về trang chủ
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
