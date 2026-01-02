'use client';

import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

export default function UnitConverterPage() {
  const [fromAmount, setFromAmount] = useState('1');
  const [toAmount, setToAmount] = useState('100');
  const [category, setCategory] = useState('length');
  const [fromUnit, setFromUnit] = useState('cm');
  const [toUnit, setToUnit] = useState('mm');

  const unitCategories = {
    length: {
      name: 'Length',
      units: ['mm', 'cm', 'm', 'km', 'in', 'ft', 'yd', 'mi'],
      baseUnit: 'mm',
      conversions: {
        mm: 1,
        cm: 10,
        m: 1000,
        km: 1000000,
        in: 25.4,
        ft: 304.8,
        yd: 914.4,
        mi: 1609344,
      },
    },
    weight: {
      name: 'Weight',
      units: ['mg', 'g', 'kg', 'oz', 'lb'],
      baseUnit: 'mg',
      conversions: {
        mg: 1,
        g: 1000,
        kg: 1000000,
        oz: 28349.5,
        lb: 453592,
      },
    },
    temperature: {
      name: 'Temperature',
      units: ['C', 'F', 'K'],
      baseUnit: 'C',
      conversions: { C: 0, F: 32, K: 273.15 },
    },
    volume: {
      name: 'Volume',
      units: ['ml', 'l', 'gal', 'oz', 'cup'],
      baseUnit: 'ml',
      conversions: {
        ml: 1,
        l: 1000,
        gal: 3785.41,
        oz: 29.5735,
        cup: 236.588,
      },
    },
  };

  const currentCategory = unitCategories[category as keyof typeof unitCategories];
  const conversionData = [
    { from: 'cm', to: 'mm', rate: '1 cm = 10 mm' },
    { from: 'm', to: 'cm', rate: '1 m = 100 cm' },
    { from: 'km', to: 'm', rate: '1 km = 1,000 m' },
    { from: 'in', to: 'cm', rate: '1 in = 2.54 cm' },
    { from: 'ft', to: 'm', rate: '1 ft = 0.3048 m' },
    { from: 'mi', to: 'km', rate: '1 mi = 1.609 km' },
    { from: 'g', to: 'mg', rate: '1 g = 1,000 mg' },
    { from: 'kg', to: 'g', rate: '1 kg = 1,000 g' },
  ];

  return (
    <div className="container mx-auto p-6">
      <h1 className="text-3xl font-bold mb-4">Unit Converter</h1>
      <p className="text-muted-foreground mb-6">
        Convert between different units of measurement
      </p>

      {/* Category Selector */}
      <div className="mb-6">
        <label className="block text-sm font-medium mb-2 text-white">Select Category</label>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {Object.entries(unitCategories).map(([key, value]) => (
            <button
              key={key}
              onClick={() => {
                setCategory(key);
                setFromUnit(value.units[0]);
                setToUnit(value.units[1]);
              }}
              className={`p-3 rounded-lg border transition-all ${
                category === key
                  ? 'bg-blue-500/40 text-blue-300 border-blue-400/60'
                  : 'bg-white/10 text-white border-white/20 hover:bg-white/15 hover:border-white/30'
              }`}
            >
              {value.name}
            </button>
          ))}
        </div>
      </div>

      {/* Converter */}
      <div className="bg-zinc-900 w-full rounded-3xl p-8 backdrop-blur-2xl border border-white/10 mb-12">
        <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] gap-6 items-center">
          {/* From Unit */}
          <div className="space-y-4">
            <div className="flex items-baseline gap-2">
              <input
                type="text"
                value={fromAmount}
                onChange={(e) => setFromAmount(e.target.value)}
                className="bg-transparent text-5xl font-bold text-white border-none outline-none w-full"
                placeholder="0"
              />
              <span className="text-3xl text-zinc-400">{fromUnit}</span>
            </div>
            <Select value={fromUnit} onValueChange={setFromUnit}>
              <SelectTrigger className="bg-zinc-900/80 backdrop-blur-md text-zinc-200 px-4 py-2 rounded-lg border border-white/10 hover:border-white/20 transition-all">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {currentCategory.units.map((unit) => (
                  <SelectItem key={unit} value={unit}>
                    {unit}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Arrow & Update Info */}
          <div className="flex flex-col items-center gap-2">
            <ArrowRight className="text-zinc-500 size-8" />
            <p className="text-xs text-zinc-500 text-center whitespace-nowrap">
              Standard<br />conversion
            </p>
          </div>

          {/* To Unit */}
          <div className="space-y-4">
            <div className="flex items-baseline gap-2">
              <input
                type="text"
                value={toAmount}
                onChange={(e) => setToAmount(e.target.value)}
                className="bg-transparent text-5xl font-bold text-white border-none outline-none w-full"
                placeholder="0"
              />
              <span className="text-3xl text-zinc-400">{toUnit}</span>
            </div>
            <Select value={toUnit} onValueChange={setToUnit}>
              <SelectTrigger className="bg-zinc-900/80 backdrop-blur-md text-zinc-200 px-4 py-2 rounded-lg border border-white/10 hover:border-white/20 transition-all">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {currentCategory.units.map((unit) => (
                  <SelectItem key={unit} value={unit}>
                    {unit}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

      {/* Conversion Table */}
      <div>
        <div className="bg-gradient-to-br from-zinc-900 via-zinc-900 to-zinc-800 backdrop-blur-2xl rounded-2xl overflow-hidden shadow-2xl text-white border border-white/10">
          <div className="p-8">
            <h2 className="text-2xl font-bold mb-6">Common Conversions ({currentCategory.name})</h2>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-white/10 bg-white/5">
                    <th className="text-left py-4 px-4 font-semibold">From</th>
                    <th className="text-left py-4 px-4 font-semibold">To</th>
                    <th className="text-right py-4 px-4 font-semibold">Conversion Rate</th>
                  </tr>
                </thead>
                <tbody>
                  {conversionData.map((data, index) => (
                    <tr key={index} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                      <td className="py-4 px-4 font-medium">{data.from}</td>
                      <td className="py-4 px-4 font-medium">{data.to}</td>
                      <td className="py-4 px-4 text-right text-blue-400 font-semibold">{data.rate}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-white/50 text-sm mt-6">Standard international conversion rates</p>
          </div>
        </div>
      </div>
    </div>
  );
}
