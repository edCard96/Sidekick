import { useState, useRef, useEffect } from "react";
import { Camera, FlashlightOff, Settings, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";

interface CameraScannerProps {
  onCapture: (imageData: string) => void;
  isAnalyzing: boolean;
}

export default function CameraScanner({ onCapture, isAnalyzing }: CameraScannerProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [hasCamera, setHasCamera] = useState(false);
  const [cameraError, setCameraError] = useState<string | null>(null);
  const [flashEnabled, setFlashEnabled] = useState(false);

  useEffect(() => {
    startCamera();
    return () => {
      if (stream) {
        stream.getTracks().forEach(track => track.stop());
      }
    };
  }, []);

  const startCamera = async () => {
    try {
      setCameraError(null);
      const mediaStream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: 'environment', // Use back camera on mobile
          width: { ideal: 1920 },
          height: { ideal: 1080 }
        }
      });
      
      setStream(mediaStream);
      setHasCamera(true);
      
      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream;
      }
    } catch (error) {
      console.error('Camera access error:', error);
      setCameraError('Camera access denied or unavailable');
      setHasCamera(false);
    }
  };

  const captureImage = () => {
    if (!videoRef.current || !canvasRef.current || isAnalyzing) return;

    const video = videoRef.current;
    const canvas = canvasRef.current;
    const context = canvas.getContext('2d');

    if (!context) return;

    // Set canvas dimensions to match video
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;

    // Draw video frame to canvas
    context.drawImage(video, 0, 0, canvas.width, canvas.height);

    // Convert to base64 image data
    const imageData = canvas.toDataURL('image/jpeg', 0.9);
    onCapture(imageData);
  };

  const toggleFlash = () => {
    setFlashEnabled(!flashEnabled);
    // Note: FlashlightOff control would require WebRTC constraints in a real implementation
  };

  if (cameraError) {
    return (
      <div className="relative bg-gray-900 rounded-xl overflow-hidden aspect-video flex items-center justify-center">
        <div className="text-white text-center p-8">
          <Camera className="w-12 h-12 mx-auto mb-4 text-gray-400" />
          <h3 className="text-lg font-semibold mb-2">Camera Unavailable</h3>
          <p className="text-gray-300 text-sm">{cameraError}</p>
          <Button 
            onClick={startCamera} 
            variant="outline" 
            className="mt-4"
            data-testid="button-retry-camera"
          >
            Retry Camera Access
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="relative bg-gray-900 rounded-xl overflow-hidden aspect-video">
      {/* Video Stream */}
      <video
        ref={videoRef}
        autoPlay
        playsInline
        muted
        className="w-full h-full object-cover"
        data-testid="video-camera-stream"
      />
      
      {/* Hidden canvas for image capture */}
      <canvas ref={canvasRef} className="hidden" />
      
      {/* Scanning overlay */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="border-4 border-white border-dashed rounded-lg w-64 h-40 flex items-center justify-center bg-black bg-opacity-30">
          <div className="text-white text-center">
            <i className="fas fa-credit-card text-3xl mb-2"></i>
            <p className="text-sm">Position card here</p>
          </div>
        </div>
      </div>
      
      {/* Scanning controls */}
      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex items-center space-x-4">
        <Button
          variant="ghost"
          size="sm"
          className="bg-white bg-opacity-20 backdrop-blur-sm text-white hover:bg-opacity-30"
          onClick={toggleFlash}
          data-testid="button-flash"
        >
          <FlashlightOff className={`w-5 h-5 ${flashEnabled ? 'fill-current' : ''}`} />
        </Button>
        
        <Button
          size="lg"
          className="bg-white text-primary hover:bg-gray-100"
          onClick={captureImage}
          disabled={isAnalyzing || !hasCamera}
          data-testid="button-capture"
        >
          {isAnalyzing ? (
            <Loader2 className="w-6 h-6 animate-spin" />
          ) : (
            <Camera className="w-6 h-6" />
          )}
        </Button>
        
        <Button
          variant="ghost"
          size="sm"
          className="bg-white bg-opacity-20 backdrop-blur-sm text-white hover:bg-opacity-30"
          data-testid="button-camera-settings"
        >
          <Settings className="w-5 h-5" />
        </Button>
      </div>

      {/* Analysis overlay */}
      {isAnalyzing && (
        <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
          <div className="text-white text-center">
            <Loader2 className="w-12 h-12 animate-spin mx-auto mb-4" />
            <p className="text-lg font-semibold">Analyzing Card...</p>
            <p className="text-sm text-gray-300">This may take a few moments</p>
          </div>
        </div>
      )}
    </div>
  );
}
