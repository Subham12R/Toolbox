'use client';

import { useState, useRef, useEffect } from 'react';
import { Upload, Download, X, Image as ImageIcon, Loader, MoveHorizontal, AlertCircle } from 'lucide-react';
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export default function BackgroundRemoverPage() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [processedUrl, setProcessedUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [dragActive, setDragActive] = useState(false);
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const [downloadQuality, setDownloadQuality] = useState('high');
  const containerRef = useRef<HTMLDivElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && file.type.startsWith('image/')) {
      setSelectedFile(file);
      setPreviewUrl(URL.createObjectURL(file));
      setProcessedUrl(null);
    }
  };

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    const file = e.dataTransfer.files?.[0];
    if (file && file.type.startsWith('image/')) {
      setSelectedFile(file);
      setPreviewUrl(URL.createObjectURL(file));
      setProcessedUrl(null);
    }
  };

  const handleRemoveBackground = async () => {
    if (!selectedFile) return;

    setLoading(true);
    try {
      // Simulate background removal process
      await new Promise((resolve) => setTimeout(resolve, 2000));
      // In a real app, you would call an API here
      setProcessedUrl(previewUrl); // Placeholder
    } catch (error) {
      console.error('Error removing background:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleClear = () => {
    setSelectedFile(null);
    setPreviewUrl(null);
    setProcessedUrl(null);
    setLoading(false);
  };

  const handleDownload = () => {
    if (processedUrl) {
      const link = document.createElement('a');
      link.href = processedUrl;
      link.download = 'background-removed.png';
      link.click();
    }
  };

  const handleMouseDown = () => {
    setIsDragging(true);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isDragging || !containerRef.current) return;
    
    const rect = containerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const percentage = (x / rect.width) * 100;
    setSliderPosition(Math.min(Math.max(percentage, 0), 100));
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    
    const rect = containerRef.current.getBoundingClientRect();
    const x = e.touches[0].clientX - rect.left;
    const percentage = (x / rect.width) * 100;
    setSliderPosition(Math.min(Math.max(percentage, 0), 100));
  };

  useEffect(() => {
    const handleGlobalMouseUp = () => setIsDragging(false);
    document.addEventListener('mouseup', handleGlobalMouseUp);
    return () => document.removeEventListener('mouseup', handleGlobalMouseUp);
  }, []);

  return (
    <div className="min-h-screen bg-zinc-900">
      <div className="container mx-auto px-4 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold mb-4 text-white">Background Remover</h1>
          <p className="text-xl text-zinc-400 max-w-2xl mx-auto">
            Remove backgrounds from your images instantly with AI
          </p>
        </div>

        {/* Main Container */}
        <div className="max-w-4xl mx-auto">
          {!previewUrl ? (
            /* Upload Area */
            <div
              className={`relative border-2 border-dashed rounded-3xl p-12 transition-all ${
                dragActive
                  ? 'border-blue-500 bg-blue-500/10'
                  : 'border-white/30 bg-zinc-800/50 hover:border-white/50'
              }`}
              onDragEnter={handleDrag}
              onDragLeave={handleDrag}
              onDragOver={handleDrag}
              onDrop={handleDrop}
            >
              <div className="flex flex-col items-center justify-center gap-6">
                <div className="w-20 h-20 rounded-full bg-zinc-500/20 flex items-center justify-center">
                  <Upload className="w-10 h-10 text-white" />
                </div>
                
                <div className="text-center">
                  <h3 className="text-2xl font-semibold text-white mb-2">
                    Upload Your Image
                  </h3>
                  <p className="text-zinc-400 mb-4">
                    Drag and drop your image here, or click to browse
                  </p>
                  <p className="text-sm text-zinc-500">
                    Supports: JPG, PNG, WEBP • Max size: 10MB
                  </p>
                </div>

                <Label
                  htmlFor="picture"
                  className="cursor-pointer inline-flex items-center gap-2 bg-zinc-900 hover:bg-zinc-800 text-zinc-600 hover:text-white font-semibold px-8 py-3 rounded-xl transition-colors duration-300 outline-2"
                >
                  <ImageIcon className="w-5 h-5" />
                  Choose Image
                </Label>
                <Input
                  id="picture"
                  type="file"
                  accept="image/*"
                  onChange={handleFileChange}
                  className="hidden"
                />
              </div>
            </div>
          ) : (
            /* Preview and Result Area */
            <div className="space-y-6">
              <div className="bg-zinc-800 rounded-3xl p-8 border border-white/10">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-xl font-semibold text-white">
                    {processedUrl ? 'Result' : 'Preview'}
                  </h3>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={handleClear}
                    className="text-zinc-400 hover:text-white h-9 w-9"
                  >
                    <X className="w-5 h-5" />
                  </Button>
                </div>

                {/* Comparison Slider - Only show when processed */}
                {processedUrl && !loading ? (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between text-sm font-medium text-zinc-400 px-2">
                      <span>Original</span>
                      <span className="flex items-center gap-2">
                        <MoveHorizontal className="w-4 h-4" />
                        Drag to compare
                      </span>
                      <span>Background Removed</span>
                    </div>
                    
                    <div
                      ref={containerRef}
                      className="relative w-full aspect-video bg-zinc-900/50 rounded-xl overflow-hidden border border-white/10 cursor-ew-resize select-none"
                      onMouseMove={handleMouseMove}
                      onTouchMove={handleTouchMove}
                      onMouseLeave={() => setIsDragging(false)}
                    >
                      {/* Original Image (Background) */}
                      <div className="absolute inset-0">
                        <img
                          src={previewUrl || ''}
                          alt="Original"
                          className="w-full h-full object-contain"
                          draggable={false}
                        />
                        <div className="absolute top-4 left-4 bg-black/70 text-white text-xs font-semibold px-3 py-1.5 rounded-full backdrop-blur-sm">
                          Before
                        </div>
                      </div>

                      {/* Processed Image (Foreground with clip) */}
                      <div
                        className="absolute inset-0"
                        style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
                      >
                        <img
                          src={processedUrl || ''}
                          alt="Processed"
                          className="w-full h-full object-contain"
                          draggable={false}
                        />
                        <div className="absolute top-4 right-4 bg-black/70 text-white text-xs font-semibold px-3 py-1.5 rounded-full backdrop-blur-sm">
                          After
                        </div>
                      </div>

                      {/* Slider Handle */}
                      <div
                        className="absolute top-0 bottom-0 w-1 bg-white cursor-ew-resize"
                        style={{ left: `${sliderPosition}%` }}
                        onMouseDown={handleMouseDown}
                        onTouchStart={() => setIsDragging(true)}
                      >
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center">
                          <MoveHorizontal className="w-5 h-5 text-zinc-900" />
                        </div>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="grid md:grid-cols-2 gap-6">
                    {/* Original Image */}
                    <div className="space-y-3">
                      <p className="text-sm font-medium text-zinc-400">Original</p>
                      <div className="relative bg-zinc-900/50 rounded-xl overflow-hidden border border-white/10 aspect-square">
                        <img
                          src={previewUrl || ''}
                          alt="Original"
                          className="w-full h-full object-contain"
                        />
                      </div>
                    </div>

                    {/* Processing State */}
                    <div className="space-y-3">
                      <p className="text-sm font-medium text-zinc-400">Processing...</p>
                      <div className="relative bg-zinc-900/50 rounded-xl overflow-hidden border border-white/10 aspect-square">
                        {loading && (
                          <div className="absolute inset-0 flex items-center justify-center">
                            <Loader className="w-8 h-8 text-blue-400 animate-spin" />
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                )}

                {/* Action Buttons */}
                <div className="flex gap-4 mt-8">
                  {!processedUrl ? (
                    <Button
                      onClick={handleRemoveBackground}
                      disabled={loading}
                      className="flex-1 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 disabled:from-blue-500/50 disabled:to-blue-600/50 text-white font-bold py-3 px-6 rounded-xl transition-all duration-300 shadow-lg h-auto"
                    >
                      {loading ? (
                        <>
                          <Loader className="w-5 h-5 animate-spin mr-2" />
                          Processing...
                        </>
                      ) : (
                        <>
                          <ImageIcon className="w-5 h-5 mr-2" />
                          Remove Background
                        </>
                      )}
                    </Button>
                  ) : (
                    <>
                      <Button
                        onClick={handleDownload}
                        className="flex bg-green-600 border-2 hover:bg-green-500 text-white font-bold py-2 px-4 rounded-xl transition-colors duration-300 cursor-pointer h-auto"
                      >
                        <Download className="w-5 h-5 mr-2" />
                        Download Image
                      </Button>
                      <Select value={downloadQuality} onValueChange={setDownloadQuality}>
                        <SelectTrigger className="w-[140px] bg-zinc-900/80 border-white/20 px-4 py-2 border-2">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="high">High Quality</SelectItem>
                          <SelectItem value="medium">Medium Quality</SelectItem>
                          <SelectItem value="low">Low Quality</SelectItem>
                        </SelectContent>
                      </Select>
                      <Button
                        onClick={handleClear}
                        variant="secondary"
                        className="bg-zinc-900 hover:bg-zinc-800 border-2 text-white font-semibold py-2 px-4 rounded-xl h-auto"
                      >
                        Upload New
                      </Button>
                    </>
                  )}
                </div>
              </div>

              {/* Disclaimer */}
              <div className="outline rounded-md p-4">
                <div className="flex gap-3">
                  
                  <div>
                    <p className="text-white font-medium">Disclaimer</p>
                    <p className="text-zinc-400 text-sm leading-relaxed">
                      This tool is for personal and educational use only. Please ensure you have the right to modify and use the images you upload. The processed images are not stored on our servers and remain on your device.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
