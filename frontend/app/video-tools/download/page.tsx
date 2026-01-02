'use client';

import { useState } from 'react';
import { Download, Link as LinkIcon, CheckCircle, AlertCircle, Loader } from 'lucide-react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Button } from '@/components/ui/button';

export default function VideoDownloadPage() {
  const [url, setUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [quality, setQuality] = useState('720p');
  const [audioOnly, setAudioOnly] = useState(false);

  const handleDownload = async () => {
    if (!url.trim()) {
      setStatus('error');
      return;
    }

    setLoading(true);
    setStatus('idle');

    try {
      // Simulate download process
      await new Promise((resolve) => setTimeout(resolve, 2000));
      setStatus('success');
      setTimeout(() => setStatus('idle'), 3000);
    } catch {
      setStatus('error');
    } finally {
      setLoading(false);
    }
  };

  const supportedPlatforms = [
    'YouTube',
    'Instagram',
    'TikTok',
    'Twitter/X',
    'Facebook',
    'Vimeo',
  ];

  return (
    <div className="min-h-screen bg-zinc-900">
      <div className="container mx-auto px-4 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold mb-4 text-white">Video Downloader</h1>
          <p className="text-xl text-zinc-400 max-w-2xl mx-auto mb-6">
            Download videos from popular platforms in high quality
          </p>

          {/* Supported Platforms */}
          <div className="flex flex-wrap justify-center gap-3 mb-2">
            {supportedPlatforms.map((platform) => (
              <span
                key={platform}
                className="px-4 py-2 bg-blue-500/20 border border-blue-500/40 rounded-full text-sm text-blue-400 font-medium"
              >
                {platform}
              </span>
            ))}
          </div>
        </div>

        {/* Main Container */}
        <div className="max-w-2xl mx-auto">
          <div className="bg-transparent rounded-3xl p-2 md:p-2">
            {/* URL Input Section */}
            <div className="mb-8">
              <label className="block text-white font-semibold mb-4 text-lg">
                <LinkIcon className="w-5 h-5 inline mr-2" />
                Video URL
              </label>
              <div className="relative">
                <input
                  type="text"
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  placeholder="Paste your video link here..."
                  className="w-full bg-zinc-900/80 border border-white/20 rounded-md px-4 py-2 text-white placeholder-white/40 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all text-lg"
                />
              </div>
            </div>

            {/* Quality Selection */}
            <div className="mb-8">
              <label className="block text-white font-semibold mb-4">Download Quality</label>
              <Select value={quality} onValueChange={setQuality}>
                <SelectTrigger className="w-full bg-zinc-900/80 border border-white/20 rounded-md px-6 py-4 text-white focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all text-lg font-medium">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="360p">360p - Low Quality</SelectItem>
                  <SelectItem value="480p">480p - Medium Quality</SelectItem>
                  <SelectItem value="720p">720p - High Quality (HD)</SelectItem>
                  <SelectItem value="1080p">1080p - Very High Quality (Full HD)</SelectItem>
                  <SelectItem value="4k">4K - Ultra High Quality</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Audio Only Option */}
            <div className="mb-8">
              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={audioOnly}
                  onChange={(e) => setAudioOnly(e.target.checked)}
                  className="w-5 h-5 rounded border-white/20 accent-zinc-600 bg-zinc-900"
                />
                <span className="text-white font-semibold">Download Audio Only (MP3)</span>
              </label>
            </div>

            {/* Status Messages */}
            {status === 'success' && (
              <div className="mb-6 p-4 bg-green-500/20 border border-green-500/40 rounded-lg flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-green-400" />
                <span className="text-green-300">Download started successfully!</span>
              </div>
            )}

            {status === 'error' && (
              <div className="mb-6 p-2 bg-red-500/20 border border-red-500/40 rounded-lg flex items-center gap-3">
                <AlertCircle className="w-5 h-5 text-red-400" />
                <span className="text-red-300">Please enter a valid video URL</span>
              </div>
            )}

            {/* Download Button */}
            <Button
              onClick={handleDownload}
              disabled={loading}
              className="px-4 py-4 w-full text-lg font-medium rounded-lg flex justify-center items-center gap-3"
            >
              {loading ? (
                <>
                  <Loader className="w-5 h-5 animate-spin" />
                  Downloading...
                </>
              ) : (
                <>
                  <Download className="w-5 h-5" />
                  Download Video
                </>
              )}
            </Button>

            {/* Info Footer */}
            <p className="text-white/50 text-sm text-center mt-6">
              Files will be saved to your Downloads folder. Maximum file size: 2GB
            </p>
          </div>

          {/* Disclaimer */}
          <div className="mt-2 p-6 rounded-lg border">
            <h3 className="text-lg font-bold text-white mb-3">Educational Disclaimer</h3>
            <p className="text-zinc-200 text-sm leading-relaxed">
              This tool is provided for educational purposes only. Users are responsible for ensuring they have the legal right to download any content. Please respect copyright laws and the terms of service of content platforms. Do not use this tool to download copyrighted material without proper authorization. The developers are not responsible for any misuse of this application.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
