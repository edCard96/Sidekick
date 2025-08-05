import { useParams, Link } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { ArrowLeft, Share2, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import GradingBreakdown from "@/components/grading-breakdown";
import type { CardAnalysis } from "@shared/schema";

export default function Results() {
  const { id } = useParams<{ id: string }>();

  const { data: analysis, isLoading, error } = useQuery<CardAnalysis>({
    queryKey: ['/api/card-analysis', id],
    enabled: !!id,
  });

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16">
              <div className="flex items-center space-x-3">
                <Link href="/">
                  <Button variant="ghost" size="sm">
                    <ArrowLeft className="w-4 h-4 mr-2" />
                    Back
                  </Button>
                </Link>
                <Skeleton className="h-6 w-32" />
              </div>
            </div>
          </div>
        </nav>
        
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Card>
            <CardContent className="p-6">
              <div className="grid lg:grid-cols-3 gap-8">
                <div className="lg:col-span-1">
                  <Skeleton className="w-full h-96 rounded-lg" />
                </div>
                <div className="lg:col-span-2 space-y-6">
                  <Skeleton className="h-32 rounded-xl" />
                  <div className="grid grid-cols-2 gap-4">
                    <Skeleton className="h-24 rounded-xl" />
                    <Skeleton className="h-24 rounded-xl" />
                    <Skeleton className="h-24 rounded-xl" />
                    <Skeleton className="h-24 rounded-xl" />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </main>
      </div>
    );
  }

  if (error || !analysis) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <Card className="w-full max-w-md mx-4">
          <CardContent className="pt-6 text-center">
            <div className="text-red-500 mb-4">
              <i className="fas fa-exclamation-triangle text-4xl"></i>
            </div>
            <h1 className="text-2xl font-bold text-gray-900 mb-4">Analysis Not Found</h1>
            <p className="text-gray-600 mb-6">
              The card analysis you're looking for could not be found.
            </p>
            <Link href="/">
              <Button>
                Return Home
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    );
  }

  const getGradeColor = (grade: number) => {
    if (grade >= 9) return "grade-excellent";
    if (grade >= 7) return "grade-good";
    return "grade-poor";
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-3">
              <Link href="/">
                <Button variant="ghost" size="sm" data-testid="button-back">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Back
                </Button>
              </Link>
              <div>
                <h1 className="text-xl font-bold text-gray-900">Analysis Results</h1>
                <p className="text-xs text-gray-500">Professional Grade Assessment</p>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <Button variant="outline" size="sm" data-testid="button-share">
                <Share2 className="w-4 h-4 mr-2" />
                Share
              </Button>
              <Button variant="outline" size="sm" data-testid="button-download">
                <Download className="w-4 h-4 mr-2" />
                Download
              </Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Analysis Results */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Card className="overflow-hidden">
          <div className={`bg-gradient-to-r text-white p-6 ${
            analysis.overallGrade >= 9 
              ? 'from-green-500 to-green-600' 
              : analysis.overallGrade >= 7 
                ? 'from-yellow-500 to-yellow-600'
                : 'from-red-500 to-red-600'
          }`}>
            <h2 className="text-2xl font-bold mb-2">Analysis Complete</h2>
            <p className="text-opacity-90">Your card has been analyzed using PSA grading criteria</p>
          </div>
          
          <CardContent className="p-6">
            <div className="grid lg:grid-cols-3 gap-8">
              {/* Scanned Card Image */}
              <div className="lg:col-span-1">
                <div className="bg-gray-100 rounded-xl p-4">
                  <img 
                    src={analysis.imageUrl} 
                    alt="Scanned card"
                    className="w-full rounded-lg shadow-md"
                    data-testid="img-scanned-card"
                  />
                  <div className="mt-4 text-center">
                    <div className="text-sm text-gray-600">Scanned Image</div>
                    <div className="text-xs text-gray-500 mt-1">High Resolution Analysis</div>
                  </div>
                </div>
              </div>
              
              {/* Overall Grade and Breakdown */}
              <div className="lg:col-span-2 space-y-6">
                {/* Overall Score */}
                <div className={`text-center text-white rounded-2xl p-8 bg-gradient-to-br ${
                  analysis.overallGrade >= 9 
                    ? 'from-green-500 to-green-600' 
                    : analysis.overallGrade >= 7 
                      ? 'from-yellow-500 to-yellow-600'
                      : 'from-red-500 to-red-600'
                }`}>
                  <div className="text-6xl font-bold mb-2" data-testid="text-overall-grade">
                    {analysis.overallGrade}
                  </div>
                  <div className="text-xl font-semibold mb-2" data-testid="text-grade-description">
                    {analysis.gradeDescription}
                  </div>
                  <div className="text-opacity-90">
                    Professional PSA-style assessment
                  </div>
                </div>
                
                {/* Detailed Breakdown */}
                <GradingBreakdown analysis={analysis} />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/scanner">
            <Button size="lg" className="w-full sm:w-auto" data-testid="button-scan-another">
              Scan Another Card
            </Button>
          </Link>
          <Button variant="outline" size="lg" className="w-full sm:w-auto" data-testid="button-get-grading-advice">
            Get Grading Advice
          </Button>
        </div>
      </main>
    </div>
  );
}
