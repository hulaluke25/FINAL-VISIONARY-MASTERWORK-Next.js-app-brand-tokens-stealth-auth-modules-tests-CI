'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { RefreshCw, Download, TrendingUp, TrendingDown } from 'lucide-react';
import { ProgressRing } from '@/components/charts/ProgressRing';
import { GlobalMap } from '@/components/charts/GlobalMap';

export function ExecutiveDashboard() {
  const [lastUpdated, setLastUpdated] = useState(new Date());
  
  // Exact metrics as specified
  const kpiMetrics = [
    {
      label: 'Agents Online',
      value: '33,2K',
      subtitle: 'Active operational agents',
      trend: { direction: 'up', value: '+12%' },
      color: 'text-green-400'
    },
    {
      label: 'Ops / Sec',
      value: '7,945',
      subtitle: 'Operations per second',
      trend: { direction: 'up', value: '+8%' },
      color: 'text-green-400'
    },
    {
      label: 'Content / Day',
      value: '4,820',
      subtitle: 'Daily content processed',
      trend: { direction: 'up', value: '+15%' },
      color: 'text-green-400'
    },
    {
      label: 'Revenue',
      value: '4.61M',
      subtitle: 'Monthly recurring revenue',
      trend: { direction: 'up', value: '+23%' },
      color: 'text-green-400'
    }
  ];

  const statusMetrics = [
    {
      label: 'Global F56 Latency',
      value: '325 ms',
      status: 'Optimal',
      color: 'text-green-400'
    },
    {
      label: 'Security Posture',
      value: '94.7%',
      status: 'Secure',
      color: 'text-green-400'
    }
  ];

  const capacityMetrics = [
    {
      label: 'Tokens / Sec',
      value: 825,
      maxValue: 1000,
      color: '#2291DD'
    },
    {
      label: 'CPU / VRAM',
      value: 55,
      maxValue: 100,
      color: '#8628CF'
    },
    {
      label: 'Queue Depth',
      value: 23.7,
      maxValue: 100,
      color: '#8628CF'
    }
  ];

  const incidents = [
    {
      type: 'Incident',
      time: '10 m ago',
      priority: 'high',
      description: 'Database connection timeout',
      icon: '⚠️'
    },
    {
      type: 'Runbook',
      time: '25 m ago',
      priority: 'medium',
      description: 'Scheduled maintenance deployment',
      icon: '⚠️'
    },
    {
      type: 'Incident',
      time: '1 h ago',
      priority: 'low',
      description: 'Minor API rate limit exceeded',
      icon: 'ℹ️'
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setLastUpdated(new Date());
    }, 30000); // Update every 30 seconds

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-text">Executive Dashboard</h1>
          <p className="text-text-muted mt-1">
            Last updated: {lastUpdated.toLocaleTimeString()}
          </p>
        </div>
        <div className="flex items-center space-x-3">
          <button className="flex items-center space-x-2 px-4 py-2 bg-primary/10 text-primary border border-primary/20 rounded-button hover:bg-primary/20 transition-colors">
            <RefreshCw className="h-4 w-4" />
            <span className="text-sm">Refresh</span>
          </button>
          <button className="flex items-center space-x-2 px-4 py-2 bg-primary text-white rounded-button hover:bg-primary/90 transition-colors">
            <Download className="h-4 w-4" />
            <span className="text-sm">Export</span>
          </button>
        </div>
      </div>

      {/* KPI Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {kpiMetrics.map((metric, index) => (
          <motion.div
            key={metric.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-bg-navy border border-primary/20 rounded-card p-6 hover:border-primary/40 transition-colors"
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-text-muted">{metric.label}</span>
              <div className={`flex items-center space-x-1 text-xs ${metric.color}`}>
                {metric.trend.direction === 'up' ? (
                  <TrendingUp className="h-3 w-3" />
                ) : (
                  <TrendingDown className="h-3 w-3" />
                )}
                <span>{metric.trend.value}</span>
              </div>
            </div>
            <div className="text-2xl font-bold text-text mb-1">{metric.value}</div>
            <div className="text-xs text-text-muted">{metric.subtitle}</div>
          </motion.div>
        ))}
      </div>

      {/* Status Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {statusMetrics.map((metric, index) => (
          <motion.div
            key={metric.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 + index * 0.1 }}
            className="bg-bg-navy border border-primary/20 rounded-card p-6"
          >
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm font-medium text-text-muted mb-2">{metric.label}</div>
                <div className="text-xl font-bold text-text">{metric.value}</div>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                <span className="text-sm text-green-400">{metric.status}</span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Incidents & Runbooks */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="bg-bg-navy border border-primary/20 rounded-card p-6"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-text">Incidents & Runbooks</h3>
            <span className="text-sm text-text-muted">Status</span>
          </div>
          <div className="space-y-3">
            {incidents.map((incident, index) => (
              <div
                key={index}
                className="flex items-center justify-between p-3 bg-bg-space/50 rounded-lg"
              >
                <div className="flex items-center space-x-3">
                  <span className="text-lg">{incident.icon}</span>
                  <div>
                    <div className="font-medium text-text">{incident.type}</div>
                    <div className="text-sm text-text-muted">{incident.description}</div>
                  </div>
                </div>
                <div className="text-sm text-text-muted">{incident.time}</div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Capacity Monitoring */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="bg-bg-navy border border-primary/20 rounded-card p-6"
        >
          <h3 className="text-lg font-semibold text-text mb-6">Capacity</h3>
          <div className="grid grid-cols-3 gap-4">
            {capacityMetrics.map((metric, index) => (
              <div key={metric.label} className="text-center">
                <ProgressRing
                  value={metric.value}
                  maxValue={metric.maxValue}
                  size={100}
                  strokeWidth={8}
                  color={metric.color}
                />
                <div className="mt-2">
                  <div className="text-sm font-medium text-text">{metric.value}%</div>
                  <div className="text-xs text-text-muted">{metric.label}</div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Global Map */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="bg-bg-navy border border-primary/20 rounded-card p-6"
        >
          <h3 className="text-lg font-semibold text-text mb-4">Global Network</h3>
          <GlobalMap />
          <div className="mt-4 flex items-center justify-between text-xs text-text-muted">
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-primary rounded-full"></div>
              <span>Edge Nodes</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-yellow-400 rounded-full"></div>
              <span>Anomalies</span>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}