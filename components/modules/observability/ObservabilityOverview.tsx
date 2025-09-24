'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Activity, AlertTriangle, Clock, Zap, Server, Database, Globe, Shield } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';

export function ObservabilityOverview() {
  const [metrics, setMetrics] = useState({
    uptime: 99.97,
    responseTime: 245,
    errorRate: 0.03,
    throughput: 2847
  });

  const performanceData = [
    { time: '00:00', cpu: 45, memory: 62, latency: 180, errors: 2 },
    { time: '04:00', cpu: 38, memory: 58, latency: 165, errors: 1 },
    { time: '08:00', cpu: 52, memory: 68, latency: 195, errors: 3 },
    { time: '12:00', cpu: 68, memory: 75, latency: 220, errors: 5 },
    { time: '16:00', cpu: 72, memory: 78, latency: 245, errors: 4 },
    { time: '20:00', cpu: 58, memory: 70, latency: 210, errors: 2 }
  ];

  const systemHealth = [
    { service: 'API Gateway', status: 'healthy', uptime: 99.99, responseTime: 45, errors: 0 },
    { service: 'Database', status: 'healthy', uptime: 99.95, responseTime: 120, errors: 1 },
    { service: 'Cache Layer', status: 'warning', uptime: 99.80, responseTime: 85, errors: 3 },
    { service: 'Message Queue', status: 'healthy', uptime: 99.97, responseTime: 65, errors: 0 },
    { service: 'File Storage', status: 'healthy', uptime: 99.98, responseTime: 95, errors: 1 },
    { service: 'CDN', status: 'healthy', uptime: 99.99, responseTime: 25, errors: 0 }
  ];

  const alerts = [
    { id: 'alert-001', severity: 'high', service: 'Database', message: 'Connection pool exhausted', time: '2 min ago', status: 'active' },
    { id: 'alert-002', severity: 'medium', service: 'Cache Layer', message: 'Memory usage above 85%', time: '15 min ago', status: 'acknowledged' },
    { id: 'alert-003', severity: 'low', service: 'API Gateway', message: 'Response time spike detected', time: '1 hour ago', status: 'resolved' },
    { id: 'alert-004', severity: 'high', service: 'Message Queue', message: 'Queue depth exceeded threshold', time: '3 hours ago', status: 'resolved' }
  ];

  const kpiCards = [
    {
      label: 'System Uptime',
      value: `${metrics.uptime}%`,
      icon: Activity,
      color: 'text-green-400',
      change: '+0.01%'
    },
    {
      label: 'Avg Response Time',
      value: `${metrics.responseTime}ms`,
      icon: Clock,
      color: 'text-blue-400',
      change: '-12ms'
    },
    {
      label: 'Error Rate',
      value: `${metrics.errorRate}%`,
      icon: AlertTriangle,
      color: 'text-red-400',
      change: '-0.02%'
    },
    {
      label: 'Throughput',
      value: `${metrics.throughput.toLocaleString()}/min`,
      icon: Zap,
      color: 'text-purple-400',
      change: '+8%'
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'healthy': return 'text-green-400';
      case 'warning': return 'text-yellow-400';
      case 'critical': return 'text-red-400';
      default: return 'text-text-muted';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'healthy': return '✅';
      case 'warning': return '⚠️';
      case 'critical': return '❌';
      default: return '⏸️';
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'high': return 'text-red-400 bg-red-400/10';
      case 'medium': return 'text-yellow-400 bg-yellow-400/10';
      case 'low': return 'text-blue-400 bg-blue-400/10';
      default: return 'text-text-muted bg-text-muted/10';
    }
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setMetrics(prev => ({
        uptime: Math.max(99.5, Math.min(100, prev.uptime + (Math.random() - 0.5) * 0.01)),
        responseTime: Math.max(150, Math.min(400, prev.responseTime + (Math.random() - 0.5) * 20)),
        errorRate: Math.max(0, Math.min(1, prev.errorRate + (Math.random() - 0.5) * 0.02)),
        throughput: prev.throughput + Math.floor((Math.random() - 0.5) * 50)
      }));
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-text">Observability Overview</h1>
          <p className="text-text-muted mt-1">
            System performance monitoring and health analytics
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
          <span className="text-sm text-green-400">Monitoring Active</span>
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

      {/* Performance Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-bg-navy border border-primary/20 rounded-card p-6"
        >
          <h3 className="text-lg font-semibold text-text mb-6">System Performance (24h)</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={performanceData}>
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
                <Area type="monotone" dataKey="cpu" stackId="1" stroke="#2291DD" fill="#2291DD" fillOpacity={0.3} />
                <Area type="monotone" dataKey="memory" stackId="1" stroke="#8628CF" fill="#8628CF" fillOpacity={0.3} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
          <div className="flex items-center justify-center space-x-6 mt-4">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-primary rounded-full"></div>
              <span className="text-sm text-text-muted">CPU Usage</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-accent rounded-full"></div>
              <span className="text-sm text-text-muted">Memory Usage</span>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-bg-navy border border-primary/20 rounded-card p-6"
        >
          <h3 className="text-lg font-semibold text-text mb-6">Latency & Errors</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={performanceData}>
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
                <Line type="monotone" dataKey="latency" stroke="#2291DD" strokeWidth={2} dot={false} />
                <Line type="monotone" dataKey="errors" stroke="#EF4444" strokeWidth={2} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
          <div className="flex items-center justify-center space-x-6 mt-4">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-primary rounded-full"></div>
              <span className="text-sm text-text-muted">Latency (ms)</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-red-400 rounded-full"></div>
              <span className="text-sm text-text-muted">Errors</span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* System Health and Alerts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="bg-bg-navy border border-primary/20 rounded-card p-6"
        >
          <h3 className="text-lg font-semibold text-text mb-6">System Health</h3>
          <div className="space-y-4">
            {systemHealth.map((service, index) => (
              <motion.div
                key={service.service}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.7 + index * 0.1 }}
                className="flex items-center justify-between p-4 bg-bg-space/50 rounded-lg"
              >
                <div className="flex items-center space-x-3">
                  <span className="text-lg">{getStatusIcon(service.status)}</span>
                  <div>
                    <div className="font-medium text-text">{service.service}</div>
                    <div className="text-sm text-text-muted">
                      {service.uptime}% uptime • {service.responseTime}ms response
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <div className={`text-sm font-medium ${getStatusColor(service.status)}`}>
                    {service.status.charAt(0).toUpperCase() + service.status.slice(1)}
                  </div>
                  <div className="text-xs text-text-muted">
                    {service.errors} errors
                  </div>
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
          <h3 className="text-lg font-semibold text-text mb-6">Active Alerts</h3>
          <div className="space-y-3">
            {alerts.map((alert, index) => (
              <motion.div
                key={alert.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.8 + index * 0.1 }}
                className={`p-4 rounded-lg border-l-4 ${
                  alert.severity === 'high' ? 'border-red-400 bg-red-400/5' :
                  alert.severity === 'medium' ? 'border-yellow-400 bg-yellow-400/5' :
                  'border-blue-400 bg-blue-400/5'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center space-x-2">
                    <span className={`px-2 py-1 rounded text-xs font-medium ${getSeverityColor(alert.severity)}`}>
                      {alert.severity.toUpperCase()}
                    </span>
                    <span className="text-sm text-text-muted">{alert.service}</span>
                  </div>
                  <span className="text-xs text-text-muted">{alert.time}</span>
                </div>
                <div className="text-sm text-text">{alert.message}</div>
                <div className="flex items-center justify-between mt-2">
                  <span className={`text-xs ${
                    alert.status === 'active' ? 'text-red-400' :
                    alert.status === 'acknowledged' ? 'text-yellow-400' :
                    'text-green-400'
                  }`}>
                    {alert.status.charAt(0).toUpperCase() + alert.status.slice(1)}
                  </span>
                  <button className="text-xs text-primary hover:text-primary/80 transition-colors">
                    View Details
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Infrastructure Overview */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
        className="bg-bg-navy border border-primary/20 rounded-card p-6"
      >
        <h3 className="text-lg font-semibold text-text mb-6">Infrastructure Overview</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { name: 'Servers', count: 24, status: 'healthy', icon: Server },
            { name: 'Databases', count: 8, status: 'healthy', icon: Database },
            { name: 'CDN Nodes', count: 156, status: 'healthy', icon: Globe },
            { name: 'Security', count: 12, status: 'warning', icon: Shield }
          ].map((item, index) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.9 + index * 0.1 }}
              className="text-center p-4 bg-bg-space/50 rounded-lg"
            >
              <item.icon className={`h-8 w-8 mx-auto mb-2 ${
                item.status === 'healthy' ? 'text-green-400' : 'text-yellow-400'
              }`} />
              <div className="text-2xl font-bold text-text">{item.count}</div>
              <div className="text-sm text-text-muted">{item.name}</div>
              <div className={`text-xs mt-1 ${
                item.status === 'healthy' ? 'text-green-400' : 'text-yellow-400'
              }`}>
                {item.status.charAt(0).toUpperCase() + item.status.slice(1)}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}