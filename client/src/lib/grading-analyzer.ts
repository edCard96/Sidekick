export interface GradingCriteria {
  corners: number;
  edges: number;
  centering: number;
  surface: number;
}

export interface GradingResult {
  overallGrade: number;
  gradeDescription: string;
  criteria: GradingCriteria;
  recommendations: string[];
}

export function analyzeCardCondition(imageData: string): Promise<GradingResult> {
  // In a real implementation, this would use computer vision APIs
  // For now, we'll simulate analysis with realistic variance
  
  return new Promise((resolve) => {
    setTimeout(() => {
      // Simulate processing time
      const baseGrade = 7.5 + Math.random() * 2; // 7.5 - 9.5 range
      const variance = 0.5;
      
      const criteria: GradingCriteria = {
        corners: Math.min(10, Math.max(1, baseGrade + (Math.random() - 0.5) * variance)),
        edges: Math.min(10, Math.max(1, baseGrade + (Math.random() - 0.5) * variance)),
        centering: Math.min(10, Math.max(1, baseGrade + (Math.random() - 0.5) * variance)),
        surface: Math.min(10, Math.max(1, baseGrade + (Math.random() - 0.5) * variance)),
      };
      
      const overallGrade = (criteria.corners + criteria.edges + criteria.centering + criteria.surface) / 4;
      
      let gradeDescription = "Poor";
      if (overallGrade >= 9.5) gradeDescription = "Gem Mint";
      else if (overallGrade >= 9.0) gradeDescription = "Mint";
      else if (overallGrade >= 8.5) gradeDescription = "Near Mint-Mint+";
      else if (overallGrade >= 8.0) gradeDescription = "Near Mint";
      else if (overallGrade >= 7.0) gradeDescription = "Near Mint-";
      else if (overallGrade >= 6.0) gradeDescription = "Excellent-Mint";
      else if (overallGrade >= 5.0) gradeDescription = "Excellent";
      else if (overallGrade >= 4.0) gradeDescription = "Very Good-Excellent";
      else if (overallGrade >= 3.0) gradeDescription = "Very Good";
      else if (overallGrade >= 2.0) gradeDescription = "Good";

      const recommendations: string[] = [];
      
      if (overallGrade >= 8.5) {
        recommendations.push("Excellent candidate for PSA grading");
        recommendations.push("Consider Express service for faster turnaround");
      } else if (overallGrade >= 7.0) {
        recommendations.push("Good candidate for PSA grading");
        recommendations.push("Regular service recommended");
      } else {
        recommendations.push("Consider if grading cost is worth potential value");
        recommendations.push("May be better suited for personal collection");
      }

      resolve({
        overallGrade: Math.round(overallGrade * 10) / 10,
        gradeDescription,
        criteria: {
          corners: Math.round(criteria.corners * 10) / 10,
          edges: Math.round(criteria.edges * 10) / 10,
          centering: Math.round(criteria.centering * 10) / 10,
          surface: Math.round(criteria.surface * 10) / 10,
        },
        recommendations,
      });
    }, 2000); // Simulate 2 second processing time
  });
}

export function getGradeColorClass(grade: number): string {
  if (grade >= 9) return "text-green-600";
  if (grade >= 7) return "text-yellow-600";
  return "text-red-600";
}

export function getGradeBgColorClass(grade: number): string {
  if (grade >= 9) return "bg-green-500";
  if (grade >= 7) return "bg-yellow-500";
  return "bg-red-500";
}
