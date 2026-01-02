'use client';

import { useState, useEffect } from 'react';
import { ArrowRight } from 'lucide-react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

const API_KEY = process.env.NEXT_PUBLIC_EXCHANGE_RATE_API_KEY;

export default function CurrencyConverterPage() {
  const [fromAmount, setFromAmount] = useState('1');
  const [toAmount, setToAmount] = useState('');
  const [fromCurrency, setFromCurrency] = useState('USD');
  const [toCurrency, setToCurrency] = useState('EUR');
  const [exchangeRates, setExchangeRates] = useState<Record<string, number>>({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const currencies = [
    { code: 'USD', name: 'US Dollar', symbol: '$' },
    { code: 'EUR', name: 'Euro', symbol: '€' },
    { code: 'GBP', name: 'British Pound', symbol: '£' },
    { code: 'INR', name: 'Indian Rupee', symbol: '₹' },
    { code: 'JPY', name: 'Japanese Yen', symbol: '¥' },
    { code: 'AUD', name: 'Australian Dollar', symbol: 'A$' },
    { code: 'CAD', name: 'Canadian Dollar', symbol: 'C$' },
    { code: 'CHF', name: 'Swiss Franc', symbol: 'CHF' },
    { code: 'CNY', name: 'Chinese Yuan', symbol: '¥' },
    { code: 'SEK', name: 'Swedish Krona', symbol: 'kr' },
    { code: 'NZD', name: 'New Zealand Dollar', symbol: 'NZ$' },
    { code: 'MXN', name: 'Mexican Peso', symbol: '₱' },
    { code: 'SGD', name: 'Singapore Dollar', symbol: 'S$' },
    { code: 'HKD', name: 'Hong Kong Dollar', symbol: 'HK$' },
    { code: 'NOK', name: 'Norwegian Krone', symbol: 'kr' },
    { code: 'KRW', name: 'South Korean Won', symbol: '₩' },
    { code: 'TRY', name: 'Turkish Lira', symbol: '₺' },
    { code: 'RUB', name: 'Russian Ruble', symbol: '₽' },
    { code: 'BRL', name: 'Brazilian Real', symbol: 'R$' },
    { code: 'ZAR', name: 'South African Rand', symbol: 'R' },
  ];

  // Fetch exchange rates
  useEffect(() => {
    const fetchRates = async () => {
      try {
        setLoading(true);
        const response = await fetch(
          `https://v6.exchangerate-api.com/v6/${API_KEY}/latest/${fromCurrency}`
        );
        const data = await response.json();
        
        if (data.result === 'success') {
          setExchangeRates(data.conversion_rates);
          setError('');
        } else {
          setError('Failed to fetch exchange rates');
        }
      } catch (err) {
        setError('Error fetching rates: ' + (err instanceof Error ? err.message : 'Unknown error'));
      } finally {
        setLoading(false);
      }
    };

    fetchRates();
  }, [fromCurrency]);

  // Convert amount
  useEffect(() => {
    if (exchangeRates[toCurrency]) {
      const amount = parseFloat(fromAmount) || 0;
      const rate = exchangeRates[toCurrency];
      const converted = (amount * rate).toFixed(2);
      setToAmount(converted);
    }
  }, [fromAmount, toCurrency, exchangeRates]);

  const getCurrencyName = (code: string) => {
    return currencies.find(c => c.code === code)?.name || code;
  };

  const getCurrencySymbol = (code: string) => {
    return currencies.find(c => c.code === code)?.symbol || '';
  };

  return (
    <div className="container mx-auto p-6">
      <h1 className="text-3xl font-bold mb-4">Currency Converter</h1>
      <p className="text-muted-foreground mb-6">
        Convert between different currencies with live rates
      </p>
      
      {error && (
        <div className="mb-6 bg-red-500/20 border border-red-500/50 rounded-lg p-4 text-red-200">
          {error}
        </div>
      )}
      
      <div className="bg-zinc-900 w-full rounded-3xl p-8 backdrop-blur-2xl outline">
        <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] gap-6 items-center">
          {/* From Currency */}
          <div className="space-y-4">
            <div className="flex items-baseline gap-2">
              <input
                type="number"
                value={fromAmount}
                onChange={(e) => setFromAmount(e.target.value)}
                className="bg-transparent text-5xl font-bold text-white border-none outline-none w-full [&::-webkit-outer-spin-button]:hidden [&::-webkit-inner-spin-button]:hidden [&::-moz-number-spin-button]:hidden"
                placeholder="0"
                disabled={loading}
              />
              <span className="text-3xl text-zinc-400">{fromCurrency.toLowerCase()}</span>
            </div>
            <Select value={fromCurrency} onValueChange={setFromCurrency}>
              <SelectTrigger className="bg-zinc-900/80 backdrop-blur-md text-zinc-200 px-4 py-2 rounded-lg border border-white/10 hover:border-white/20 transition-all">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {currencies.map((curr) => (
                  <SelectItem key={curr.code} value={curr.code}>
                    {curr.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Arrow & Update Info */}
          <div className="bg-white/10 h-full w-0.5 justify-center relative left-1/2 ">

          </div>

          {/* To Currency */}
          <div className="space-y-4">
            <div className="flex items-baseline gap-2">
              <span className="text-3xl text-zinc-400">{getCurrencySymbol(toCurrency)}</span>
              <input
                type="text"
                value={loading ? 'Loading...' : toAmount}
                readOnly
                className="bg-transparent text-5xl font-bold text-white border-none outline-none w-full"
                placeholder="0"
              />
            </div>
            <Select value={toCurrency} onValueChange={setToCurrency}>
              <SelectTrigger className="bg-zinc-900/80 backdrop-blur-md text-zinc-200 px-4 py-2 rounded-lg border border-white/10 hover:border-white/20 transition-all">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {currencies.map((curr) => (
                  <SelectItem key={curr.code} value={curr.code}>
                    {curr.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

      {/* Exchange Rates Table */}
      <div className="mt-12">
        <div className=" bg-zinc-900 backdrop-blur-2xl rounded-2xl overflow-hidden shadow-2xl text-white border border-white/10">
          <div className="p-8">
            <h2 className="text-2xl font-bold mb-6">Exchange Rates from {fromCurrency}</h2>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-white/10 bg-white/5 rounded">
                    <th className="text-left py-4 px-4 font-semibold">Currency</th>
                    <th className="text-right py-4 px-4 font-semibold">Rate</th>
                  </tr>
                </thead>
                <tbody>
                  {currencies.map((curr) => (
                    <tr key={curr.code} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                      <td className="py-4 px-4 font-medium">{curr.code}</td>
                      <td className="py-4 px-4 text-right font-semibold">
                        {loading ? 'Loading...' : (exchangeRates[curr.code]?.toFixed(4) || 'N/A')}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-white/50 text-sm mt-6">Last updated: Just now</p>
          </div>
        </div>
      </div>
    </div>
  );
}
