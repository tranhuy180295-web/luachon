import { useEffect, useState } from "react";
import { AlertCircle } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";

export function MobileChartTip() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  if (!isMobile) return null;

  return (
    <Alert className="mb-4 bg-blue-50 border-blue-300">
      <AlertCircle className="h-4 w-4 text-blue-600" />
      <AlertDescription className="text-sm text-blue-900">
        <strong>💡 Mẹo:</strong> Để có trải nghiệm tốt nhất, hãy xoay ngang
        màn hình điện thoại khi xem biểu đồ.
      </AlertDescription>
    </Alert>
  );
}
