import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { Search, CheckCircle, XCircle, Loader2 } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import type { PsaCertificate } from "@shared/schema";

export default function PsaVerification() {
  const [certNumber, setCertNumber] = useState("");
  const [verificationResult, setVerificationResult] = useState<PsaCertificate | null>(null);
  const { toast } = useToast();

  const verifyMutation = useMutation({
    mutationFn: async (certNum: string) => {
      const response = await fetch(`/api/psa/verify/${certNum}`, {
        method: 'POST',
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || 'Verification failed');
      }

      return response.json();
    },
    onSuccess: (data: PsaCertificate) => {
      setVerificationResult(data);
      toast({
        title: "Certificate Verified",
        description: "PSA certificate found and validated.",
      });
    },
    onError: (error: Error) => {
      setVerificationResult(null);
      toast({
        title: "Verification Failed",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const handleVerify = () => {
    if (!certNumber.trim()) {
      toast({
        title: "Invalid Input",
        description: "Please enter a PSA certificate number.",
        variant: "destructive",
      });
      return;
    }

    verifyMutation.mutate(certNumber.trim());
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleVerify();
    }
  };

  return (
    <Card className="overflow-hidden">
      <div className="bg-gradient-to-r from-purple-500 to-purple-600 text-white p-6">
        <h3 className="text-xl font-bold mb-2">PSA Certificate Verification</h3>
        <p className="text-purple-100">Verify authentic PSA graded cards</p>
      </div>
      
      <CardContent className="p-6 space-y-4">
        <div>
          <Label htmlFor="cert-number" className="block text-sm font-medium text-gray-700 mb-2">
            PSA Certificate Number
          </Label>
          <div className="flex space-x-2">
            <Input
              id="cert-number"
              type="text"
              placeholder="Enter cert number"
              value={certNumber}
              onChange={(e) => setCertNumber(e.target.value)}
              onKeyPress={handleKeyPress}
              disabled={verifyMutation.isPending}
              data-testid="input-cert-number"
            />
            <Button 
              onClick={handleVerify}
              disabled={verifyMutation.isPending}
              data-testid="button-verify-cert"
            >
              {verifyMutation.isPending ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Search className="w-4 h-4" />
              )}
            </Button>
          </div>
        </div>
        
        {/* Verification Result */}
        {verificationResult && (
          <div className="bg-green-50 border border-green-200 rounded-lg p-4" data-testid="verification-result">
            <div className="flex items-center space-x-3">
              <CheckCircle className="text-green-500 w-6 h-6" />
              <div>
                <div className="font-semibold text-green-800">Certificate Verified</div>
                <div className="text-sm text-green-600">
                  {verificationResult.grade ? `PSA Grade ${verificationResult.grade}` : 'Certificate Found'}
                </div>
                <div className="text-xs text-green-500 mt-1">
                  Cert #{verificationResult.certNumber}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Error State */}
        {verifyMutation.isError && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4" data-testid="verification-error">
            <div className="flex items-center space-x-3">
              <XCircle className="text-red-500 w-6 h-6" />
              <div>
                <div className="font-semibold text-red-800">Verification Failed</div>
                <div className="text-sm text-red-600">
                  {verifyMutation.error?.message || 'Unknown error occurred'}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Info */}
        <div className="text-xs text-gray-500">
          Enter a PSA certificate number to verify authenticity and view grading details.
        </div>
      </CardContent>
    </Card>
  );
}
