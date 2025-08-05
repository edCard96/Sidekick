import { useRef, useState } from "react";
import { CloudUpload, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";

interface UploadZoneProps {
  onUpload: (imageData: string) => void;
  isAnalyzing: boolean;
}

export default function UploadZone({ onUpload, isAnalyzing }: UploadZoneProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isDragOver, setIsDragOver] = useState(false);

  const handleFileSelect = (file: File) => {
    if (!file.type.startsWith('image/')) {
      alert('Please select an image file');
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      const imageData = e.target?.result as string;
      onUpload(imageData);
    };
    reader.readAsDataURL(file);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    
    const files = Array.from(e.dataTransfer.files);
    if (files.length > 0) {
      handleFileSelect(files[0]);
    }
  };

  const handleClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      handleFileSelect(files[0]);
    }
  };

  return (
    <div 
      className={`border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-colors ${
        isDragOver 
          ? 'border-primary bg-blue-50' 
          : 'border-gray-300 hover:border-primary'
      } ${isAnalyzing ? 'opacity-50 pointer-events-none' : ''}`}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      onClick={handleClick}
      data-testid="upload-zone"
    >
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        className="hidden"
        data-testid="input-file-upload"
      />
      
      {isAnalyzing ? (
        <div className="space-y-4">
          <Loader2 className="w-12 h-12 text-primary mx-auto animate-spin" />
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Processing Image</h3>
            <p className="text-gray-600">Analyzing your card...</p>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          <CloudUpload className="w-12 h-12 text-gray-400 mx-auto" />
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Or Upload an Image</h3>
            <p className="text-gray-600 mb-4">Drag & drop your card image or click to browse</p>
            <Button 
              variant="outline"
              className="bg-primary text-white hover:bg-blue-700"
              data-testid="button-choose-file"
            >
              Choose File
            </Button>
          </div>
        </div>
      )}
      
      <div className="mt-4 text-xs text-gray-500">
        Supports JPG, PNG, WEBP (Max 10MB)
      </div>
    </div>
  );
}
