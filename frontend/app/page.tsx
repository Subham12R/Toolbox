import Image from "next/image";
import Link from 'next/link';
import Logo from "../public/logos/Icon.png";
import { Image as ImageIcon, Video, Code, Calculator, User, ArrowRight, Download } from 'lucide-react';

export default function Home() {
  return (
    <div className="min-h-screen bg-zinc-900 flex flex-col">
      {/* Top Bar */}
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Image src={Logo} alt="ToolBox Logo" width={40} height={40} className="rounded-full bg-amber-100" />
            <span className="font-bold text-white">ToolBox</span>
          </div>
          <button className="w-10 h-10 rounded-full bg-zinc-800 border border-white/10 hover:bg-zinc-700 transition-colors flex items-center justify-center">
            <User className="w-5 h-5 text-zinc-300" />
          </button>
        </div>
      </div>

      {/* Hero Section */}
      <div className="container mx-auto px-4 py-12 text-center">
        <h1 className="text-5xl md:text-6xl font-bold text-white mb-4">
          Create. Convert. Calculate.
        </h1>
        <p className="text-lg text-zinc-400 max-w-xl mx-auto mb-8">
          Your toolkit is a powerful asset. With ToolBox you have everything you need to be productive.
        </p>
        
        {/* Navigation Dots */}
        <div className="flex items-center justify-center gap-3 mb-16">
          <div className="w-2 h-2 rounded-full bg-zinc-600"></div>
          <div className="w-2 h-2 rounded-full bg-zinc-600"></div>
          <div className="w-10 h-10 rounded-full bg-zinc-700 flex items-center justify-center border border-white/10">
            <Image src={Logo} alt="Logo" width={24} height={24} className="rounded-full" />
          </div>
          <div className="w-2 h-2 rounded-full bg-zinc-600"></div>
          <div className="w-2 h-2 rounded-full bg-zinc-600"></div>
        </div>
      </div>

      {/* Feature Cards */}
      <div className="container mx-auto px-4 pb-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {/* Card 1 - Tools Count */}
          <div className="bg-zinc-800 rounded-3xl p-6 border border-white/10">
            <p className="text-sm text-zinc-400 mb-2">Available tools</p>
            <h2 className="text-4xl font-bold text-white mb-4">20+</h2>
            
            {/* Mini chart visualization */}
            <svg className="w-full h-20 mb-4" viewBox="0 0 200 60">
              <path 
                d="M 0 50 Q 30 45, 50 35 T 100 30 T 150 20 T 200 15" 
                fill="none" 
                stroke="#52525b" 
                strokeWidth="2"
              />
            </svg>
            
            <p className="text-sm text-zinc-400">Categories:</p>
            <p className="font-semibold text-zinc-200">4 tool types</p>
          </div>

          {/* Card 2 - Tool Categories */}
          <div className="bg-zinc-800 rounded-3xl p-6 border border-white/10">
            <h3 className="text-lg font-semibold text-white text-center mb-6">Explore tools</h3>
            
            {/* Circular icons layout */}
            <div className="relative h-40 mb-6">
              <div className="absolute top-0 left-1/2 -translate-x-1/2">
                <div className="w-14 h-14 rounded-full bg-blue-500/20 flex items-center justify-center border border-blue-500/30">
                  <ImageIcon className="w-7 h-7 text-blue-400" />
                </div>
              </div>
              <div className="absolute top-1/2 -translate-y-1/2 right-4">
                <div className="w-14 h-14 rounded-full bg-purple-500/20 flex items-center justify-center border border-purple-500/30">
                  <Video className="w-7 h-7 text-purple-400" />
                </div>
              </div>
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2">
                <div className="w-14 h-14 rounded-full bg-green-500/20 flex items-center justify-center border border-green-500/30">
                  <Code className="w-7 h-7 text-green-400" />
                </div>
              </div>
              <div className="absolute top-1/2 -translate-y-1/2 left-4">
                <div className="w-14 h-14 rounded-full bg-orange-500/20 flex items-center justify-center border border-orange-500/30">
                  <Calculator className="w-7 h-7 text-orange-400" />
                </div>
              </div>
            </div>
            
            <Link 
              href="/dashboard"
              className="flex items-center justify-center gap-2 w-full py-3 bg-zinc-700 hover:bg-zinc-600 text-white rounded-xl font-medium transition-colors border border-white/10"
            >
              <Download className="w-4 h-4" />
              Open Dashboard
            </Link>
          </div>

          {/* Card 3 - Features */}
          <div className="bg-zinc-800 rounded-3xl p-6 border border-white/10">
            <div className="space-y-3 mb-6">
              <div className="bg-zinc-700 rounded-xl p-3 text-sm text-zinc-300 max-w-[80%] ml-auto">
                What tools are available?
              </div>
              <div className="bg-zinc-700 rounded-xl p-3 text-sm text-zinc-300 max-w-[80%] ml-auto">
                Can I convert currencies?
              </div>
              <div className="bg-zinc-700 rounded-xl p-3 text-sm text-zinc-300 max-w-[80%] ml-auto">
                How do I remove backgrounds?
              </div>
            </div>
            
            <div className="flex items-center justify-between">
              <div>
                <p className="font-semibold text-white">Powerful tools at your</p>
                <p className="font-semibold text-white">fingertips</p>
              </div>
              <Link 
                href="/dashboard"
                className="w-10 h-10 rounded-full bg-zinc-700 hover:bg-zinc-600 flex items-center justify-center transition-colors border border-white/10"
              >
                <ArrowRight className="w-5 h-5 text-white" />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="mt-auto py-6 border-t border-white/5">
        <div className="container mx-auto px-4 text-center">
          <p className="text-sm text-zinc-500">made by <span className="text-zinc-400">subham12r</span></p>
        </div>
      </footer>
    </div>
  );
}
