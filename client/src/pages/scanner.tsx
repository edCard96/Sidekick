import { useState } from "react";
import { Link, useLocation } from "wouter";
import { ArrowLeft, Lightbulb } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import CameraScanner from "@/components/camera-scanner";
import UploadZone from "@/components/upload-zone";

export default function Scanner() {
  const [, setLocation] = useLocation();
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const handleImageCapture = async (imageData: string) => {
    setIsAnalyzing(true);
    
    try {
      const response = await fetch('/api/analyze-card-image', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ imageData }),
      });

      if (!response.ok) {
        throw new Error('Analysis failed');
      }

      const analysisResult = await response.json();
      
      // Save the analysis
      const saveResponse = await fetch('/api/card-analysis', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(analysisResult),
      });

      if (!saveResponse.ok) {
        throw new Error('Failed to save analysis');
      }

      const savedAnalysis = await saveResponse.json();
      setLocation(`/results/${savedAnalysis.id}`);
    } catch (error) {
      console.error('Analysis error:', error);
      // Handle error (show toast notification)
    } finally {
      setIsAnalyzing(false);
    }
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
                <h1 className="text-xl font-bold text-gray-900">Card Scanner</h1>
                <p className="text-xs text-gray-500">AI-Powered Analysis</p>
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Scanner Interface */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Card className="overflow-hidden">
          <div className="bg-gradient-to-r from-primary to-psa-light text-white p-6">
            <h2 className="text-2xl font-bold mb-2">Card Scanner</h2>
            <p className="text-blue-100">Position your card within the frame for optimal analysis</p>
          </div>
          
          <CardContent className="p-6">
            <div className="grid lg:grid-cols-2 gap-8">
              {/* Camera Interface */}
              <div className="space-y-6">
                <CameraScanner 
                  onCapture={handleImageCapture} 
                  isAnalyzing={isAnalyzing}
                />
                
                {/* Upload Alternative */}
                <UploadZone 
                  onUpload={handleImageCapture}
                  isAnalyzing={isAnalyzing}
                />
              </div>
              
              {/* Scanning Guidelines */}
              <div className="space-y-6">
                <Card className="bg-blue-50 border-blue-200">
                  <CardContent className="p-6">
                    <h3 className="text-lg font-semibold text-primary mb-4 flex items-center">
                      <Lightbulb className="w-5 h-5 mr-2" />
                      Scanning Tips
                    </h3>
                    <ul className="space-y-3 text-sm text-blue-800">
                      <li className="flex items-start space-x-2">
                        <i className="fas fa-check-circle text-grade-excellent mt-0.5"></i>
                        <span>Ensure good lighting without glare</span>
                      </li>
                      <li className="flex items-start space-x-2">
                        <i className="fas fa-check-circle text-grade-excellent mt-0.5"></i>
                        <span>Keep the card flat and centered</span>
                      </li>
                      <li className="flex items-start space-x-2">
                        <i className="fas fa-check-circle text-grade-excellent mt-0.5"></i>
                        <span>Capture all four corners clearly</span>
                      </li>
                      <li className="flex items-start space-x-2">
                        <i className="fas fa-check-circle text-grade-excellent mt-0.5"></i>
                        <span>Use a neutral background</span>
                      </li>
                    </ul>
                  </CardContent>
                </Card>
                
                {/* PSA Grading Criteria */}
                <Card>
                  <CardContent className="p-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">PSA Grading Factors</h3>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div className="text-center p-3 bg-gray-50 rounded-lg">
                        <i className="fas fa-vector-square text-primary text-xl mb-2"></i>
                        <div className="font-medium">Corners</div>
                      </div>
                      <div className="text-center p-3 bg-gray-50 rounded-lg">
                        <i className="fas fa-border-style text-primary text-xl mb-2"></i>
                        <div className="font-medium">Edges</div>
                      </div>
                      <div className="text-center p-3 bg-gray-50 rounded-lg">
                        <i className="fas fa-crosshairs text-primary text-xl mb-2"></i>
                        <div className="font-medium">Centering</div>
                      </div>
                      <div className="text-center p-3 bg-gray-50 rounded-lg">
                        <i className="fas fa-eye text-primary text-xl mb-2"></i>
                        <div className="font-medium">Surface</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
