'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown, DollarSign, Activity, Shield, Zap } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

export function CryptoOverview() {
  const [cryptoData, setCryptoData] = useState({
    totalValue: 2847392.50,
    dailyChange: 4.2,
    volume24h: 125000000,
    activeTrades: 1847
  });

  const priceData = [
    { time: '00:00', btc: 43250, eth: 2650, sol: 98 },
    { time: '04:00', btc: 43800, eth: 2680, sol: 102 },
    { time: '08:00', btc: 44100, eth: 2710, sol: 105 },
    { time: '12:00', btc: 44500, eth: 2740, sol: 108 },
    { time: '16:00', btc: 44800, eth: 2770, sol: 112 },
    { time: '20:00', btc: 45100, eth: 2800, sol: 115 }
  ];

  const portfolioData = [
    { name: 'Bitcoin', value: 45, color: '#F7931A' },
    { name: 'Ethereum', value: 30, color: '#627EEA' },
    { name: 'Solana', value: 15, color: '#9945FF' },
    { name: 'Other', value: 10, color: '#2291DD' }
  ];

  const topCoins = [
    { name: 'Bitcoin', symbol: 'BTC', price: 45100, change: 4.2, volume: 45000000, marketCap: 850000000000 },
    { name: 'Ethereum', symbol: 'ETH', price: 2800, change: 3.8, volume: 32000000, marketCap: 340000000000 },
    { name: 'Solana', symbol: 'SOL', price: 115, change: 8.5, volume: 15000000, marketCap: 50000000000 },
    { name: 'Cardano', symbol: 'ADA', price: 0.45, change: -1.2, volume: 8000000, marketCap: 15000000000 },
    { name: 'Polygon', symbol: 'MATIC', price: 0.85, change: 2.1, volume: 5000000, marketCap: 8000000000 }
  ];

  const tradingMetrics = [
    {
      label: 'Total Portfolio Value',
      value: `$${(cryptoData.totalValue / 1000000).toFixed(2)}M`,
      icon: DollarSign,
      color: 'text-green-400',
      change: `+${cryptoData.dailyChange}%`
    },
    {
      label: '24h Volume',
      value: `$${(cryptoData.volume24h / 1000000).toFixed(1)}M`,
      icon: Activity,
      color: 'text-blue-400',
      change: '+12%'
    },
    {
      label: 'Active Trades',
      value: cryptoData.activeTrades.toLocaleString(),
      icon: Zap,
      color: 'text-purple-400',
      change: '+8%'
    },
    {
      label: 'Security Score',
      value: '98.7%',
      icon: Shield,
      color: 'text-green-400',
      change: '+0.3%'
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCryptoData(prev => ({
        totalValue: prev.totalValue + (Math.random() - 0.5) * 10000,
        dailyChange: prev.dailyChange + (Math.random() - 0.5) * 0.5,
        volume24h: prev.volume24h + (Math.random() - 0.5) * 1000000,
        activeTrades: prev.activeTrades + Math.floor((Math.random() - 0.5) * 10)
      }));
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-text">Cryptocurrency Overview</h1>
          <p className="text-text-muted mt-1">
            Real-time crypto market analysis and portfolio tracking
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
          <span className="text-sm text-green-400">Market Active</span>
        </div>
      </div>

      {/* Trading Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {tradingMetrics.map((metric, index) => (
          <motion.div
            key={metric.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-bg-navy border border-primary/20 rounded-card p-6 hover:border-primary/40 transition-colors"
          >
            <div className="flex items-center justify-between mb-4">
              <metric.icon className={`h-6 w-6 ${metric.color}`} />
              <div className={`text-sm font-medium ${metric.color}`}>
                {metric.change}
              </div>
            </div>
            <div className="text-2xl font-bold text-text mb-1">{metric.value}</div>
            <div className="text-sm text-text-muted">{metric.label}</div>
          </motion.div>
        ))}
      </div>

      {/* Price Charts and Portfolio */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-bg-navy border border-primary/20 rounded-card p-6"
        >
          <h3 className="text-lg font-semibold text-text mb-6">Price Movement (24h)</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={priceData}>
                <CartesianGrid strokeDasharray="3 3" stroke="currentColor" className="opacity-20" />
                <XAxis dataKey="time" stroke="currentColor" className="text-xs" />
                <YAxis stroke="currentColor" className="text-xs" />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'var(--tlgt-bg-navy)', 
                    border: '1px solid var(--tlgt-primary)',
                    borderRadius: '0.5rem',
                    color: 'var(--tlgt-text)'
                  }} 
                />
                <Line type="monotone" dataKey="btc" stroke="#F7931A" strokeWidth={2} dot={false} />
                <Line type="monotone" dataKey="eth" stroke="#627EEA" strokeWidth={2} dot={false} />
                <Line type="monotone" dataKey="sol" stroke="#9945FF" strokeWidth={2} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
          <div className="flex items-center justify-center space-x-6 mt-4">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-orange-500 rounded-full"></div>
              <span className="text-sm text-text-muted">BTC</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
              <span className="text-sm text-text-muted">ETH</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-purple-500 rounded-full"></div>
              <span className="text-sm text-text-muted">SOL</span>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-bg-navy border border-primary/20 rounded-card p-6"
        >
          <h3 className="text-lg font-semibold text-text mb-6">Portfolio Distribution</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={portfolioData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={2}
                  dataKey="value"
                >
                  {portfolioData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'var(--tlgt-bg-navy)', 
                    border: '1px solid var(--tlgt-primary)',
                    borderRadius: '0.5rem',
                    color: 'var(--tlgt-text)'
                  }} 
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="grid grid-cols-2 gap-2 mt-4">
            {portfolioData.map((item, index) => (
              <div key={item.name} className="flex items-center space-x-2">
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }}></div>
                <span className="text-sm text-text-muted">{item.name} ({item.value}%)</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Top Cryptocurrencies */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="bg-bg-navy border border-primary/20 rounded-card p-6"
      >
        <h3 className="text-lg font-semibold text-text mb-6">Top Cryptocurrencies</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-primary/20">
                <th className="text-left py-3 px-4 text-sm font-medium text-text-muted">Coin</th>
                <th className="text-right py-3 px-4 text-sm font-medium text-text-muted">Price</th>
                <th className="text-right py-3 px-4 text-sm font-medium text-text-muted">24h Change</th>
                <th className="text-right py-3 px-4 text-sm font-medium text-text-muted">Volume</th>
                <th className="text-right py-3 px-4 text-sm font-medium text-text-muted">Market Cap</th>
              </tr>
            </thead>
            <tbody>
              {topCoins.map((coin, index) => (
                <motion.tr
                  key={coin.symbol}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.7 + index * 0.1 }}
                  className="border-b border-primary/10 hover:bg-bg-space/30 transition-colors"
                >
                  <td className="py-4 px-4">
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-gradient-to-br from-primary to-royal rounded-full flex items-center justify-center text-white font-bold text-sm">
                        {coin.symbol.charAt(0)}
                      </div>
                      <div>
                        <div className="font-medium text-text">{coin.name}</div>
                        <div className="text-sm text-text-muted">{coin.symbol}</div>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-4 text-right">
                    <div className="font-bold text-text">
                      ${coin.price.toLocaleString()}
                    </div>
                  </td>
                  <td className="py-4 px-4 text-right">
                    <div className={`flex items-center justify-end space-x-1 ${
                      coin.change >= 0 ? 'text-green-400' : 'text-red-400'
                    }`}>
                      {coin.change >= 0 ? (
                        <TrendingUp className="h-4 w-4" />
                      ) : (
                        <TrendingDown className="h-4 w-4" />
                      )}
                      <span className="font-medium">{coin.change >= 0 ? '+' : ''}{coin.change}%</span>
                    </div>
                  </td>
                  <td className="py-4 px-4 text-right">
                    <div className="text-text">
                      ${(coin.volume / 1000000).toFixed(1)}M
                    </div>
                  </td>
                  <td className="py-4 px-4 text-right">
                    <div className="text-text">
                      ${(coin.marketCap / 1000000000).toFixed(1)}B
                    </div>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>
    </div>
  );
}