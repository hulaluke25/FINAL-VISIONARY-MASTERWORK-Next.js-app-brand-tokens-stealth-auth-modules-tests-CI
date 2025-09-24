'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Users, DollarSign, TrendingUp, Eye, Heart, MessageCircle } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';

export function OnlyFansOverview() {
  const [metrics, setMetrics] = useState({
    totalCreators: 2847,
    activeSubscribers: 156420,
    monthlyRevenue: 2847392,
    contentUploads: 1247
  });

  const revenueData = [
    { month: 'Jan', revenue: 2100000, subscribers: 120000 },
    { month: 'Feb', revenue: 2300000, subscribers: 135000 },
    { month: 'Mar', revenue: 2500000, subscribers: 142000 },
    { month: 'Apr', revenue: 2700000, subscribers: 148000 },
    { month: 'May', revenue: 2800000, subscribers: 152000 },
    { month: 'Jun', revenue: 2847392, subscribers: 156420 }
  ];

  const topCreators = [
    { name: 'Alexandra_Creative', revenue: 125000, subscribers: 15420, growth: '+23%' },
    { name: 'TechGuru_Pro', revenue: 98000, subscribers: 12800, growth: '+18%' },
    { name: 'DigitalArtist_99', revenue: 87000, subscribers: 11200, growth: '+31%' },
    { name: 'ContentCreator_X', revenue: 76000, subscribers: 9800, growth: '+12%' },
    { name: 'InnovationHub', revenue: 65000, subscribers: 8400, growth: '+27%' }
  ];

  const contentMetrics = [
    { type: 'Photos', count: 1247, engagement: 94.2 },
    { type: 'Videos', count: 892, engagement: 97.8 },
    { type: 'Live Streams', count: 156, engagement: 89.4 },
    { type: 'Messages', count: 3421, engagement: 91.6 }
  ];

  const kpiCards = [
    {
      label: 'Total Creators',
      value: metrics.totalCreators.toLocaleString(),
      icon: Users,
      color: 'text-blue-400',
      change: '+12%'
    },
    {
      label: 'Active Subscribers',
      value: metrics.activeSubscribers.toLocaleString(),
      icon: Eye,
      color: 'text-green-400',
      change: '+8%'
    },
    {
      label: 'Monthly Revenue',
      value: `$${(metrics.monthlyRevenue / 1000000).toFixed(2)}M`,
      icon: DollarSign,
      color: 'text-yellow-400',
      change: '+15%'
    },
    {
      label: 'Content Uploads',
      value: metrics.contentUploads.toLocaleString(),
      icon: TrendingUp,
      color: 'text-purple-400',
      change: '+22%'
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setMetrics(prev => ({
        totalCreators: prev.totalCreators + Math.floor(Math.random() * 3),
        activeSubscribers: prev.activeSubscribers + Math.floor(Math.random() * 50),
        monthlyRevenue: prev.monthlyRevenue + Math.floor(Math.random() * 10000),
        contentUploads: prev.contentUploads + Math.floor(Math.random() * 5)
      }));
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-text">OnlyFans Platform Overview</h1>
          <p className="text-text-muted mt-1">
            Creator economy analytics and content performance metrics
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
          <span className="text-sm text-green-400">Platform Active</span>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {kpiCards.map((card, index) => (
          <motion.div
            key={card.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-bg-navy border border-primary/20 rounded-card p-6 hover:border-primary/40 transition-colors"
          >
            <div className="flex items-center justify-between mb-4">
              <card.icon className={`h-6 w-6 ${card.color}`} />
              <div className={`text-sm font-medium ${card.color}`}>
                {card.change}
              </div>
            </div>
            <div className="text-2xl font-bold text-text mb-1">{card.value}</div>
            <div className="text-sm text-text-muted">{card.label}</div>
          </motion.div>
        ))}
      </div>

      {/* Revenue and Subscriber Growth */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-bg-navy border border-primary/20 rounded-card p-6"
        >
          <h3 className="text-lg font-semibold text-text mb-6">Revenue Growth</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={revenueData}>
                <CartesianGrid strokeDasharray="3 3" stroke="currentColor" className="opacity-20" />
                <XAxis dataKey="month" stroke="currentColor" className="text-xs" />
                <YAxis stroke="currentColor" className="text-xs" />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'var(--tlgt-bg-navy)', 
                    border: '1px solid var(--tlgt-primary)',
                    borderRadius: '0.5rem',
                    color: 'var(--tlgt-text)'
                  }} 
                />
                <Line 
                  type="monotone" 
                  dataKey="revenue" 
                  stroke="#2291DD" 
                  strokeWidth={3}
                  dot={{ fill: '#2291DD', strokeWidth: 2, r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-bg-navy border border-primary/20 rounded-card p-6"
        >
          <h3 className="text-lg font-semibold text-text mb-6">Content Performance</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={contentMetrics}>
                <CartesianGrid strokeDasharray="3 3" stroke="currentColor" className="opacity-20" />
                <XAxis dataKey="type" stroke="currentColor" className="text-xs" />
                <YAxis stroke="currentColor" className="text-xs" />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'var(--tlgt-bg-navy)', 
                    border: '1px solid var(--tlgt-primary)',
                    borderRadius: '0.5rem',
                    color: 'var(--tlgt-text)'
                  }} 
                />
                <Bar dataKey="engagement" fill="#8628CF" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
      </div>

      {/* Top Creators and Content Metrics */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="bg-bg-navy border border-primary/20 rounded-card p-6"
        >
          <h3 className="text-lg font-semibold text-text mb-6">Top Performing Creators</h3>
          <div className="space-y-4">
            {topCreators.map((creator, index) => (
              <motion.div
                key={creator.name}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.7 + index * 0.1 }}
                className="flex items-center justify-between p-4 bg-bg-space/50 rounded-lg hover:bg-bg-space/70 transition-colors"
              >
                <div className="flex items-center space-x-4">
                  <div className="w-10 h-10 bg-gradient-to-br from-primary to-royal rounded-full flex items-center justify-center text-white font-bold">
                    {creator.name.charAt(0)}
                  </div>
                  <div>
                    <div className="font-medium text-text">{creator.name}</div>
                    <div className="text-sm text-text-muted">
                      {creator.subscribers.toLocaleString()} subscribers
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-bold text-text">${creator.revenue.toLocaleString()}</div>
                  <div className="text-sm text-green-400">{creator.growth}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="bg-bg-navy border border-primary/20 rounded-card p-6"
        >
          <h3 className="text-lg font-semibold text-text mb-6">Content Analytics</h3>
          <div className="space-y-4">
            {contentMetrics.map((metric, index) => (
              <motion.div
                key={metric.type}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.8 + index * 0.1 }}
                className="flex items-center justify-between p-4 bg-bg-space/50 rounded-lg"
              >
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-primary/20 rounded-lg flex items-center justify-center">
                    {metric.type === 'Photos' && <Eye className="h-4 w-4 text-primary" />}
                    {metric.type === 'Videos' && <TrendingUp className="h-4 w-4 text-primary" />}
                    {metric.type === 'Live Streams' && <Heart className="h-4 w-4 text-primary" />}
                    {metric.type === 'Messages' && <MessageCircle className="h-4 w-4 text-primary" />}
                  </div>
                  <div>
                    <div className="font-medium text-text">{metric.type}</div>
                    <div className="text-sm text-text-muted">
                      {metric.count.toLocaleString()} uploads
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-lg font-bold text-text">{metric.engagement}%</div>
                  <div className="text-sm text-text-muted">Engagement</div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}