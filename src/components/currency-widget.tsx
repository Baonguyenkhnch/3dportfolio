import React, { useState, useEffect } from 'react';

interface CurrencyData {
  [key: string]: number;
  lastUpdate: string;
}

interface CurrencyOption {
  code: string;
  name: string;
  symbol: string;
}

const CurrencyWidget: React.FC = () => {
  const [currency, setCurrency] = useState<CurrencyData | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedCurrencies, setSelectedCurrencies] = useState<string[]>(['USD', 'EUR']);
  const [showCurrencySelect, setShowCurrencySelect] = useState(false);
  const [amount, setAmount] = useState<number>(1); // Số tiền để chuyển đổi

  const availableCurrencies: CurrencyOption[] = [
    { code: 'USD', name: 'US Dollar', symbol: '$' },
    { code: 'EUR', name: 'Euro', symbol: '€' },
    { code: 'GBP', name: 'British Pound', symbol: '£' },
    { code: 'JPY', name: 'Japanese Yen', symbol: '¥' },
    { code: 'KRW', name: 'South Korean Won', symbol: '₩' },
    { code: 'SGD', name: 'Singapore Dollar', symbol: 'S$' },
    { code: 'THB', name: 'Thai Baht', symbol: '฿' },
    { code: 'CNY', name: 'Chinese Yuan', symbol: '¥' },
    { code: 'AUD', name: 'Australian Dollar', symbol: 'A$' },
    { code: 'CAD', name: 'Canadian Dollar', symbol: 'C$' }
  ];

  const fetchCurrencyData = async (currencies: string[]) => {
    setLoading(true);
    try {
      // Using exchangerate-api.com (free tier available)
      // For demo purposes, I'll use mock data but show how to integrate real API
      
      // Real API call (uncomment when you want to use real data):
      // const response = await fetch(`https://api.exchangerate-api.com/v4/latest/VND`);
      // const data = await response.json();
      
      // Mock data for demo with realistic rates (1 unit of currency = X VND)
      const mockRates: { [key: string]: number } = {
        USD: 25300,  // 1 USD = 25,300 VND
        EUR: 27500,  // 1 EUR = 27,500 VND
        GBP: 32000,  // 1 GBP = 32,000 VND
        JPY: 170,    // 1 JPY = 170 VND
        KRW: 19,     // 1 KRW = 19 VND
        SGD: 18700,  // 1 SGD = 18,700 VND
        THB: 700,    // 1 THB = 700 VND
        CNY: 3500,   // 1 CNY = 3,500 VND
        AUD: 16500,  // 1 AUD = 16,500 VND
        CAD: 18500   // 1 CAD = 18,500 VND
      };

      const mockCurrency: CurrencyData = {
        lastUpdate: new Date().toLocaleString('vi-VN'),
        ...currencies.reduce((acc, curr) => {
          acc[curr] = mockRates[curr] || 0;
          return acc;
        }, {} as { [key: string]: number })
      };

      setTimeout(() => {
        setCurrency(mockCurrency);
        setLoading(false);
      }, 1000);
    } catch (error) {
      console.error('Error fetching currency:', error);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCurrencyData(selectedCurrencies);
  }, [selectedCurrencies]);

  if (loading) {
    return (
      <div className="flex items-center gap-2 text-sm">
        <div className="animate-pulse bg-gray-600 w-4 h-4 rounded"></div>
        <span className="animate-pulse text-gray-400">Loading...</span>
      </div>
    );
  }

  const toggleCurrency = (currencyCode: string) => {
    setSelectedCurrencies(prev => 
      prev.includes(currencyCode) 
        ? prev.filter(c => c !== currencyCode)
        : [...prev, currencyCode]
    );
  };

  const getCurrencyColor = (index: number) => {
    const colors = ['text-green-400', 'text-blue-400', 'text-purple-400', 'text-yellow-400', 'text-red-400'];
    return colors[index % colors.length];
  };

  return (
    <div className="relative">
      <div 
        className="flex items-center gap-3 text-sm border-l border-gray-600 pl-3 cursor-pointer hover:bg-gray-800 px-2 py-1 rounded transition"
        onClick={() => setShowCurrencySelect(!showCurrencySelect)}
      >
        <span className="text-green-400">💰</span>
        <div className="flex flex-col">
          {selectedCurrencies.map((curr, index) => (
            <div key={curr} className="flex items-center gap-2">
              <span className="text-gray-300 text-xs">{amount} {curr} =</span>
              <span className={`${getCurrencyColor(index)} font-semibold text-xs`}>
                {(currency?.[curr] * amount)?.toLocaleString('vi-VN')} VND
              </span>
            </div>
          ))}
        </div>
        <span className="text-xs text-gray-400">▼</span>
      </div>

      {/* Currency Selection Dropdown */}
      {showCurrencySelect && (
        <div className="absolute top-full right-0 mt-1 bg-gray-800 border border-gray-600 rounded-lg shadow-lg z-50 min-w-64 max-h-80 overflow-y-auto">
          <div className="p-2">
            {/* Amount Input */}
            <div className="mb-3">
              <div className="text-xs text-gray-400 mb-1 px-2">Số tiền cần chuyển đổi:</div>
              <input
                type="number"
                value={amount}
                onChange={(e) => setAmount(Number(e.target.value) || 1)}
                className="w-full px-2 py-1 bg-gray-700 border border-gray-600 rounded text-white text-sm focus:outline-none focus:border-green-400"
                min="0.01"
                step="0.01"
                placeholder="Nhập số tiền"
              />
            </div>

            <div className="text-xs text-gray-400 mb-2 px-2">Chọn loại tiền tệ (→ VND):</div>
            {availableCurrencies.map((curr) => (
              <div
                key={curr.code}
                className="flex items-center justify-between px-2 py-2 hover:bg-gray-700 rounded cursor-pointer transition"
                onClick={() => toggleCurrency(curr.code)}
              >
                <div className="flex items-center gap-2">
                  <span className="text-white text-sm">{curr.code}</span>
                  <span className="text-gray-400 text-xs">{curr.name}</span>
                  <span className="text-gray-500 text-xs">{curr.symbol}</span>
                </div>
                {selectedCurrencies.includes(curr.code) && (
                  <span className="text-green-400">✓</span>
                )}
              </div>
            ))}
            
            <div className="border-t border-gray-600 mt-2 pt-2">
              <div className="text-xs text-gray-400 px-2">
                Cập nhật: {currency?.lastUpdate}
              </div>
              <div className="text-xs text-gray-500 px-2 mt-1">
                Tỷ giá: 1 {selectedCurrencies[0] || 'USD'} = {currency?.[selectedCurrencies[0]]?.toLocaleString('vi-VN')} VND
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CurrencyWidget;
