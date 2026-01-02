'use client';

import { useState, useRef } from 'react';
import { Copy, Check, Plus, X, Palette } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Slider } from "@/components/ui/slider";

interface ColorStop {
  id: string;
  color: string;
  position: number;
  opacity: number;
}

export default function GradientGeneratorPage() {
  const [angle, setAngle] = useState(45);
  const [colorStops, setColorStops] = useState<ColorStop[]>([
    { id: '1', color: '#3b82f6', position: 0, opacity: 100 },
    { id: '2', color: '#8b5cf6', position: 100, opacity: 100 },
  ]);
  const [colorMode, setColorMode] = useState('HEL');
  const [precision, setPrecision] = useState(5);
  const [easingCurve, setEasingCurve] = useState('Linear');
  const [easingControlPoints, setEasingControlPoints] = useState([
    { x: 0, y: 0 },
    { x: 0.33, y: 0.33 },
    { x: 0.66, y: 0.66 },
    { x: 1, y: 1 },
  ]);
  const [copiedType, setCopiedType] = useState<'css' | 'url' | null>(null);
  const [selectedStopId, setSelectedStopId] = useState<string>('1');
  const [draggingPointIndex, setDraggingPointIndex] = useState<number | null>(null);
  const easingCanvasRef = useRef<HTMLDivElement>(null);

  const generateGradientCSS = () => {
    const sortedStops = colorStops.sort((a, b) => a.position - b.position);
    const colors = sortedStops
      .map(stop => {
        const rgb = parseInt(stop.color.slice(1), 16);
        const r = (rgb >> 16) & 255;
        const g = (rgb >> 8) & 255;
        const b = rgb & 255;
        const opacity = stop.opacity / 100;
        return `rgba(${r}, ${g}, ${b}, ${opacity.toFixed(2)}) ${stop.position}%`;
      })
      .join(', ');

    return `linear-gradient(${angle}deg, ${colors})`;
  };

  const handleCopy = async (type: 'css' | 'url') => {
    const css = generateGradientCSS();
    const text = type === 'css' 
      ? css
      : `background-image: ${css};`;
    
    await navigator.clipboard.writeText(text);
    setCopiedType(type);
    setTimeout(() => setCopiedType(null), 2000);
  };

  const addColorStop = () => {
    if (colorStops.length >= 5) return;
    
    const sortedStops = [...colorStops].sort((a, b) => a.position - b.position);
    let newPosition = 50;
    
    if (sortedStops.length > 1) {
      newPosition = Math.round((sortedStops[sortedStops.length - 1].position + 100) / 2);
    }

    const newStop = {
      id: Date.now().toString(),
      color: '#a855f7',
      position: Math.min(newPosition, 100),
      opacity: 100,
    };
    
    setColorStops([...colorStops, newStop]);
    setSelectedStopId(newStop.id);
  };

  const removeColorStop = (id: string) => {
    if (colorStops.length > 2) {
      const filtered = colorStops.filter(stop => stop.id !== id);
      setColorStops(filtered);
      if (selectedStopId === id) {
        setSelectedStopId(filtered[0].id);
      }
    }
  };

  const updateColorStop = (id: string, field: 'color' | 'position' | 'opacity', value: string | number) => {
    setColorStops(colorStops.map(stop => 
      stop.id === id 
        ? { 
            ...stop, 
            [field]: field === 'position' || field === 'opacity'
              ? Math.min(100, Math.max(0, value as number))
              : value 
          } 
        : stop
    ));
  };

  const selectedStop = colorStops.find(s => s.id === selectedStopId);
  const colorModes = ['LRGB', 'HEL', 'HSV', 'HCL', 'LAB'];
  const easingCurves = ['Linear', 'Ease', 'Fun'];

  // Easing curve handlers
  const handleEasingMouseDown = (e: React.MouseEvent<HTMLDivElement>, pointIndex: number) => {
    e.preventDefault();
    setDraggingPointIndex(pointIndex);
  };

  const handleEasingMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (draggingPointIndex === null || !easingCanvasRef.current) return;

    const rect = easingCanvasRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = 1 - (e.clientY - rect.top) / rect.height;

    const newPoints = [...easingControlPoints];
    const point = newPoints[draggingPointIndex];

    // Constrain points
    if (draggingPointIndex === 0) {
      newPoints[0] = { x: 0, y: Math.max(0, Math.min(1, y)) };
    } else if (draggingPointIndex === 3) {
      newPoints[3] = { x: 1, y: Math.max(0, Math.min(1, y)) };
    } else {
      newPoints[draggingPointIndex] = {
        x: Math.max(0, Math.min(1, x)),
        y: Math.max(0, Math.min(1, y)),
      };
    }

    setEasingControlPoints(newPoints);
  };

  const handleEasingMouseUp = () => {
    setDraggingPointIndex(null);
  };

  // Generate SVG path for Bezier curve
  const generateEasingPath = () => {
    const p = easingControlPoints;
    const points = [];
    for (let t = 0; t <= 1; t += 0.01) {
      const mt = 1 - t;
      const x = mt * mt * mt * p[0].x + 3 * mt * mt * t * p[1].x + 3 * mt * t * t * p[2].x + t * t * t * p[3].x;
      const y = mt * mt * mt * p[0].y + 3 * mt * mt * t * p[1].y + 3 * mt * t * t * p[2].y + t * t * t * p[3].y;
      points.push(`${x * 240},${240 - y * 240}`);
    }
    return `M ${points.join(' L ')}`;
  };

  return (
    <div className="min-h-screen bg-zinc-900">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold mb-2 text-white">Gradient Generator</h1>
          <p className="text-lg text-zinc-400">Beautiful, lush gradients ✨</p>
        </div>

        {/* Main Container - Two Column Layout */}
        <div className="max-w-7xl mx-auto grid lg:grid-cols-3 gap-6">
          {/* Left Column - Preview */}
          <div className="lg:col-span-1">
            <div
              className="w-full h-200 rounded-2xl border-4 border-purple-500/50 shadow-2xl transition-all duration-300"
              style={{ background: generateGradientCSS() }}
            />
          </div>

          {/* Right Column - Controls */}
          <div className="lg:col-span-2 space-y-4">
            {/* Colors Section */}
            <div className="bg-zinc-800 rounded-2xl p-6 border border-white/10">
              <div className="flex items-center justify-between mb-4">
                <Label className="text-white font-semibold text-base flex items-center gap-2">
                  <Palette className="w-4 h-4" />
                  Colors:
                </Label>
                <Button
                  onClick={addColorStop}
                  disabled={colorStops.length >= 5}
                  size="sm"
                  className="bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white h-8 px-3 rounded-lg"
                >
                  <Plus className="w-4 h-4 mr-1" />
                  Add
                </Button>
              </div>
              
              <div className="flex flex-wrap gap-2">
                {colorStops.map((stop) => (
                  <button
                    key={stop.id}
                    onClick={() => setSelectedStopId(stop.id)}
                    className={`relative group transition-all ${
                      selectedStopId === stop.id ? 'ring-2 ring-white/20 rounded-md' : ''
                    }`}
                  >
                    <div
                      className="w-14 h-14 rounded-lg border-2 border-white/30 hover:border-white/60 cursor-pointer transition-all"
                      style={{ backgroundColor: stop.color }}
                    />
                    <span className="absolute -bottom-5 left-1/2 -translate-x-1/2 text-xs text-zinc-300 whitespace-nowrap">
                      {stop.position}%
                    </span>
                    {colorStops.length > 2 && (
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={(e) => {
                          e.stopPropagation();
                          removeColorStop(stop.id);
                        }}
                        className="absolute -top-2 -right-2 h-5 w-5 p-0 bg-red-500 hover:bg-red-600 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        <X className="w-3 h-3 text-white" />
                      </Button>
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Selected Color Stop Editor */}
            {selectedStop && (
              <div className="bg-zinc-800 rounded-2xl p-6 border border-white/10">
                <Label className="text-white font-semibold text-base mb-4 block">
                  Edit Color {selectedStop.position}%
                </Label>
                
                <div className="space-y-4">
                  {/* Color Picker */}
                  <div className="flex items-end gap-4">
                    <div className="space-y-2">
                      <Label className="text-zinc-300 text-sm">Color:</Label>
                      <Input
                        type="color"
                        value={selectedStop.color}
                        onChange={(e) => updateColorStop(selectedStop.id, 'color', e.target.value)}
                        className="w-20 h-12 cursor-pointer border-2 border-white/30 rounded-lg p-1"
                      />
                    </div>
                    
                    <div className="flex-1 space-y-2">
                      <Label className="text-zinc-300 text-sm">Hex Value:</Label>
                      <Input
                        type="text"
                        value={selectedStop.color}
                        onChange={(e) => updateColorStop(selectedStop.id, 'color', e.target.value)}
                        className="bg-zinc-900/80 border-white/20 text-white font-mono"
                      />
                    </div>
                  </div>

                  {/* Position Slider */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <Label className="text-zinc-300 text-sm">Position:</Label>
                      <span className="text-white font-semibold">{selectedStop.position}%</span>
                    </div>
                    <Slider
                      value={[selectedStop.position]}
                      onValueChange={(value) => updateColorStop(selectedStop.id, 'position', value[0])}
                      min={0}
                      max={100}
                      step={1}
                      className="w-full"
                    />
                  </div>

                  {/* Opacity Slider */}
                  <div className="space-y-2 py-6 ">
                    <div className="flex items-center justify-between">
                      <Label className="text-zinc-300 text-sm">Opacity:</Label>
                      <span className="text-white font-semibold">{selectedStop.opacity}%</span>
                    </div>
                    <div className="relative">
                      <div 
                        className="absolute inset-0 h-10 rounded-lg overflow-hidden pointer-events-none"
                        style={{
                          background: `linear-gradient(to right, transparent, ${selectedStop.color})`
                        }}
                      />
                      <Slider
                        value={[selectedStop.opacity]}
                        onValueChange={(value) => updateColorStop(selectedStop.id, 'opacity', value[0])}
                        min={0}
                        max={100}
                        step={1}
                        className="w-full relative z-10"
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Color Mode Section */}
            <div className="bg-zinc-800 rounded-2xl p-6 border border-white/10">
              <Label className="text-white font-semibold text-base mb-3 block">Color Mode:</Label>
              <div className="flex gap-2 flex-wrap">
                {colorModes.map((mode) => (
                  <Button
                    key={mode}
                    onClick={() => setColorMode(mode)}
                    className={`py-2 px-4 rounded-lg text-sm font-medium transition-all ${
                      colorMode === mode
                        ? 'bg-blue-500 hover:bg-blue-600 text-white'
                        : 'bg-zinc-700/50 hover:bg-zinc-600 text-zinc-300 border border-white/20'
                    }`}
                  >
                    {mode}
                  </Button>
                ))}
              </div>
            </div>

            {/* Precision Slider */}
            <div className="bg-zinc-800 rounded-2xl p-6 border border-white/10">
              <div className="flex items-center justify-between mb-3">
                <Label className="text-white font-semibold text-base">Precision:</Label>
                <span className="text-white font-semibold text-lg">{precision}</span>
              </div>
              <Slider
                value={[precision]}
                onValueChange={(value) => setPrecision(value[0])}
                min={1}
                max={10}
                step={1}
                className="w-full"
              />
            </div>

            {/* Angle and Easing Curve */}
            <div className="grid grid-cols-2 gap-4">
              {/* Angle */}
              <div className="bg-zinc-800 rounded-2xl p-6 border border-white/10">
                <div className="flex items-center justify-between mb-4">
                  <Label className="text-white font-semibold text-base">Angle:</Label>
                  <span className="text-white font-semibold text-lg">{angle}°</span>
                </div>
                
                <div className="space-y-4">
                  {/* Visual Dial - Clean Clock Design */}
                  <div className="flex justify-center">
                    <button
                      onClick={(e) => {
                        const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
                        const centerX = rect.width / 2;
                        const centerY = rect.height / 2;
                        const x = e.clientX - rect.left - centerX;
                        const y = e.clientY - rect.top - centerY;
                        let deg = Math.atan2(y, x) * (180 / Math.PI) + 90;
                        if (deg < 0) deg += 360;
                        setAngle(Math.round(deg));
                      }}
                      className="relative w-40 h-40 rounded-full border-4 border-blue-500 flex items-center justify-center bg-zinc-900 hover:bg-zinc-800/80 transition-colors cursor-pointer"
                    >
                      <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid meet">
                        {/* Outer circle */}
                        <circle cx="50" cy="50" r="48" fill="none" stroke="#3f3f46" strokeWidth="0.5" opacity="0.3" />
                        
                        {/* Major ticks (0°, 90°, 180°, 270°) */}
                        {[0, 90, 180, 270].map((deg) => {
                          const rad = (deg * Math.PI) / 180;
                          const x1 = 50 + 42 * Math.cos(rad - Math.PI / 2);
                          const y1 = 50 + 42 * Math.sin(rad - Math.PI / 2);
                          const x2 = 50 + 48 * Math.cos(rad - Math.PI / 2);
                          const y2 = 50 + 48 * Math.sin(rad - Math.PI / 2);
                          return (
                            <line key={`major-${deg}`} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#60a5fa" strokeWidth="2" strokeLinecap="round" />
                          );
                        })}
                        
                        {/* Minor ticks (45°, 135°, 225°, 315°) */}
                        {[45, 135, 225, 315].map((deg) => {
                          const rad = (deg * Math.PI) / 180;
                          const x1 = 50 + 44 * Math.cos(rad - Math.PI / 2);
                          const y1 = 50 + 44 * Math.sin(rad - Math.PI / 2);
                          const x2 = 50 + 48 * Math.cos(rad - Math.PI / 2);
                          const y2 = 50 + 48 * Math.sin(rad - Math.PI / 2);
                          return (
                            <line key={`minor-${deg}`} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#60a5fa" strokeWidth="1" strokeLinecap="round" opacity="0.6" />
                          );
                        })}
                        
                        {/* Center dot */}
                        <circle cx="50" cy="50" r="3" fill="#ffffff" />
                      </svg>
                      
                      {/* Cardinal direction labels */}
                      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                        <span className="absolute top-2 text-zinc-400 text-xs font-semibold">0°</span>
                        <span className="absolute right-2 text-zinc-400 text-xs font-semibold">90°</span>
                        <span className="absolute bottom-2 text-zinc-400 text-xs font-semibold">180°</span>
                        <span className="absolute left-2 text-zinc-400 text-xs font-semibold">270°</span>
                      </div>

                      {/* Indicator line */}
                      <div
                        className="absolute w-1.5 h-14 bg-gradient-to-t from-blue-500 to-blue-400 rounded-full origin-bottom transition-transform"
                        style={{ transform: `rotate(${angle}deg)`, top: '50%', marginTop: '-56px' }}
                      />
                      
                      {/* Center circle */}
                      <div className="absolute w-5 h-5 rounded-full bg-white z-10 shadow-lg" />
                    </button>
                  </div>

                  {/* Angle Display and Input */}
                  <div className="flex gap-3 items-center justify-center">
                    <Input
                      type="number"
                      value={angle}
                      onChange={(e) => setAngle(Math.min(360, Math.max(0, parseInt(e.target.value) || 0)))}
                      min="0"
                      max="360"
                      className="w-20 bg-zinc-900/80 border-white/20 text-white text-center text-lg font-semibold"
                    />
                
                  </div>

                  {/* Slider */}
                  <Slider
                    value={[angle]}
                    onValueChange={(value) => setAngle(value[0])}
                    min={0}
                    max={360}
                    step={1}
                    className="w-full"
                  />

                  {/* Preset Angles */}
                  <div className="grid grid-cols-4 gap-2">
                    {[0, 90, 180, 270].map((preset) => (
                      <Button
                        key={preset}
                        onClick={() => setAngle(preset)}
                        className={`py-2 px-2 rounded-lg text-xs font-medium transition-all h-auto ${
                          angle === preset
                            ? 'bg-blue-500 hover:bg-blue-600 text-white'
                            : 'bg-zinc-700/50 hover:bg-zinc-600 text-zinc-300 border border-white/20'
                        }`}
                      >
                        {preset}°
                      </Button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Easing Curve */}
              <div className="bg-zinc-800 rounded-2xl p-6 border border-white/10">
                <Label className="text-white font-semibold text-base mb-4 block">Easing Curve:</Label>
                
                {/* Interactive Curve Editor */}
                <div 
                  ref={easingCanvasRef}
                  onMouseMove={handleEasingMouseMove}
                  onMouseUp={handleEasingMouseUp}
                  onMouseLeave={handleEasingMouseUp}
                  className="bg-zinc-900 rounded-xl border border-white/10 mb-4 p-4 cursor-crosshair select-none"
                  style={{ width: '100%', height: '240px', position: 'relative' }}
                >
                  <svg width="100%" height="100%" viewBox="0 0 240 240" style={{ position: 'absolute', top: 0, left: 0 }}>
                    {/* Grid lines */}
                    <g stroke="#3f3f46" strokeWidth="0.5" opacity="0.3">
                      {[0, 1, 2, 3, 4].map((i) => (
                        <line key={`h${i}`} x1="0" y1={i * 60} x2="240" y2={i * 60} />
                      ))}
                      {[0, 1, 2, 3, 4].map((i) => (
                        <line key={`v${i}`} x1={i * 60} y1="0" x2={i * 60} y2="240" />
                      ))}
                    </g>

                    {/* Diagonal reference line */}
                    <line x1="0" y1="240" x2="240" y2="0" stroke="#60a5fa" strokeWidth="1" opacity="0.2" strokeDasharray="4" />

                    {/* Bezier curve */}
                    <path d={generateEasingPath()} stroke="#3b82f6" strokeWidth="3" fill="none" />

                    {/* Control point lines */}
                    {[0, 1, 2, 3].map((i) => {
                      const p = easingControlPoints[i];
                      return (
                        <circle
                          key={`line${i}`}
                          cx={p.x * 240}
                          cy={240 - p.y * 240}
                          r="3"
                          fill="none"
                          stroke="#60a5fa"
                          strokeWidth="1"
                          opacity="0.4"
                        />
                      );
                    })}

                    {/* Control lines between points */}
                    {[0, 1, 2].map((i) => {
                      const p1 = easingControlPoints[i];
                      const p2 = easingControlPoints[i + 1];
                      return (
                        <line
                          key={`controlline${i}`}
                          x1={p1.x * 240}
                          y1={240 - p1.y * 240}
                          x2={p2.x * 240}
                          y2={240 - p2.y * 240}
                          stroke="#60a5fa"
                          strokeWidth="1"
                          opacity="0.3"
                          strokeDasharray="3"
                        />
                      );
                    })}
                  </svg>

                  {/* Draggable control points */}
                  {easingControlPoints.map((point, idx) => (
                    <div
                      key={`point${idx}`}
                      onMouseDown={(e) => handleEasingMouseDown(e as any, idx)}
                      className={`absolute w-3 h-3 rounded-full cursor-grab active:cursor-grabbing transition-all ${
                        draggingPointIndex === idx
                          ? 'bg-blue-400 shadow-lg shadow-blue-500'
                          : 'bg-blue-500 hover:bg-blue-400'
                      }`}
                      style={{
                        left: `${point.x * 100}%`,
                        top: `${(1 - point.y) * 100}%`,
                        transform: 'translate(-50%, -50%)',
                      }}
                    />
                  ))}
                </div>

                {/* Preset buttons */}
                <div className="grid grid-cols-3 gap-2">
                  {easingCurves.map((curve) => (
                    <button
                      key={curve}
                      onClick={() => {
                        setEasingCurve(curve);
                        if (curve === 'Linear') {
                          setEasingControlPoints([
                            { x: 0, y: 0 },
                            { x: 0.33, y: 0.33 },
                            { x: 0.66, y: 0.66 },
                            { x: 1, y: 1 },
                          ]);
                        } else if (curve === 'Ease') {
                          setEasingControlPoints([
                            { x: 0, y: 0 },
                            { x: 0.25, y: 0.1 },
                            { x: 0.75, y: 0.9 },
                            { x: 1, y: 1 },
                          ]);
                        } else if (curve === 'Fun') {
                          setEasingControlPoints([
                            { x: 0, y: 0 },
                            { x: 0.3, y: 0.8 },
                            { x: 0.7, y: 0.2 },
                            { x: 1, y: 1 },
                          ]);
                        }
                      }}
                      className={`p-2 rounded-lg text-xs font-medium transition-all h-auto border-2 ${
                        easingCurve === curve
                          ? 'border-blue-500 bg-blue-500/20 text-white'
                          : 'border-white/20 bg-zinc-700/30 hover:border-white/40 text-zinc-300'
                      }`}
                    >
                      {curve}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Your Gradient Section */}
            <div className="bg-zinc-800 rounded-2xl p-6 border border-white/10">
              <Label className="text-white font-semibold text-base mb-4 block">Your Gradient:</Label>
              <div className="bg-zinc-900 rounded-xl p-4 border border-white/10 mb-4">
                <code className="text-green-400 text-sm font-mono break-all leading-relaxed">
                  background-image: {generateGradientCSS()};
                </code>
              </div>

              <div className="flex gap-3">
                <Button
                  onClick={() => handleCopy('url')}
                  className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2.5 px-4 rounded-lg h-auto"
                >
                  {copiedType === 'url' ? (
                    <>
                      <Check className="w-4 h-4 mr-2" />
                      Copied!
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4 mr-2" />
                      Copy CSS
                    </>
                  )}
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
