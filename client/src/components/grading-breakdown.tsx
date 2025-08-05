import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import type { CardAnalysis } from "@shared/schema";

interface GradingBreakdownProps {
  analysis: CardAnalysis;
}

export default function GradingBreakdown({ analysis }: GradingBreakdownProps) {
  const getGradeColor = (score: number) => {
    if (score >= 9) return "bg-grade-excellent";
    if (score >= 7) return "bg-grade-good";
    return "bg-grade-poor";
  };

  const getGradeTextColor = (score: number) => {
    if (score >= 9) return "grade-excellent";
    if (score >= 7) return "grade-good";
    return "grade-poor";
  };

  const analysisDetails = analysis.analysisDetails as any || {};
  
  const gradingFactors = [
    {
      name: "Corners",
      score: analysis.cornersScore,
      notes: analysisDetails.cornersNotes || "Corner condition assessment",
      icon: "fas fa-vector-square"
    },
    {
      name: "Edges", 
      score: analysis.edgesScore,
      notes: analysisDetails.edgesNotes || "Edge condition assessment",
      icon: "fas fa-border-style"
    },
    {
      name: "Centering",
      score: analysis.centeringScore,
      notes: analysisDetails.centeringNotes || "Centering assessment",
      icon: "fas fa-crosshairs"
    },
    {
      name: "Surface",
      score: analysis.surfaceScore,
      notes: analysisDetails.surfaceNotes || "Surface condition assessment",
      icon: "fas fa-eye"
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {gradingFactors.map((factor) => (
        <Card key={factor.name} className="bg-gray-50">
          <CardContent className="p-4">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center space-x-2">
                <i className={`${factor.icon} text-primary`}></i>
                <span className="font-medium text-gray-900">{factor.name}</span>
              </div>
              <span 
                className={`text-lg font-bold ${getGradeTextColor(factor.score)}`}
                data-testid={`text-${factor.name.toLowerCase()}-score`}
              >
                {factor.score}
              </span>
            </div>
            <Progress 
              value={factor.score * 10} 
              className="mb-2"
              data-testid={`progress-${factor.name.toLowerCase()}`}
            />
            <p 
              className="text-xs text-gray-600"
              data-testid={`text-${factor.name.toLowerCase()}-notes`}
            >
              {factor.notes}
            </p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
