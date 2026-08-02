import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

interface ScoreCardProps {
  label: string;
  score: number;
  max: number;
}

export function ScoreCard({ label, score, max }: ScoreCardProps) {
  const percentage = (score / max) * 100;
  let barColor = "bg-gray-200";
  if (percentage >= 75) barColor = "bg-green-500";
  else if (percentage >= 50) barColor = "bg-blue-500";
  else if (percentage >= 25) barColor = "bg-yellow-500";
  else barColor = "bg-red-500";

  return (
    <div className="p-4 bg-white border border-gray-200 rounded-lg">
      <p className="text-sm text-gray-600 mb-1">{label}</p>
      <div className="flex items-baseline gap-2 mb-2">
        <p className="text-3xl font-bold text-gray-900">{score}</p>
        <p className="text-sm text-gray-500">/ {max}</p>
      </div>
      <div className="w-full bg-gray-200 rounded-full h-2">
        <div
          className={`${barColor} h-2 rounded-full`}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}

interface PillarItem {
  subtitle: string;
  interpretation: string;
  score: number;
  max: number;
}

interface PillarSectionProps {
  title: string;
  pillars: PillarItem[];
}

export function PillarSection({ title, pillars }: PillarSectionProps) {
  return (
    <div>
      <h3 className="text-xl font-bold text-blue-900 mb-4">{title}</h3>
      <div className="space-y-4">
        {pillars.map((pillar, index) => (
          <div key={index} className="pl-4 border-l-4 border-teal-500">
            <div className="flex items-center gap-3 mb-2">
              <p className="font-semibold text-gray-800">{pillar.subtitle}</p>
              <Badge variant="outline" className="text-blue-700 border-blue-600">
                {pillar.score}/{pillar.max} điểm
              </Badge>
            </div>
            <p className="text-gray-700 leading-relaxed">{pillar.interpretation}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export function ResultSeparator() {
  return <Separator className="my-6" />;
}
