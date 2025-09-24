'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Server, Database, Globe, Shield, Cpu, HardDrive, Wifi, Cloud } from 'lucide-react';
import { ProgressRing } from '@/components/charts/ProgressRing';

export function InfrastructureOverview() {
  const [infrastructureData, setInfrastructureData] = useState({
    totalServers: 24,
    activeServers: 22,
    totalStorage: 125.6,
    usedStorage: 89.3,
    networkLatency: 45,
    securityScore: 94.7
  });

  const serverClusters = [
    { name: 'Web Servers', count: 8, status: 'healthy', cpu: 65, memory: 72, storage: 45 },
    { name: 'Database Servers', count: 4, status: 'healthy', cpu: 45, memory: 85, storage: 78 },
    { name: 'Cache Servers', count: 6, status: 'warning', cpu: 80, memory: 90, storage: 25 },
    { name: 'API Servers', count: 4, status: 'healthy', cpu: 55, memory: 68, storage: 35 },
    { name: 'Load Balancers', count: 2, status: 'healthy', cpu: 25, memory: 40, storage: 15 }
  ];

  const dataCenters = [
    { name: 'US East', location: 'Virginia', servers: 8, status: 'healthy', latency: 25 },
    { name: 'US West', location: 'California', servers: 6, status: 'healthy', latency: 35 },
    { name: 'EU Central', location: 'Frankfurt', servers: 5, status: 'healthy', latency: 45 },
    { name: 'Asia Pacific', location: 'Singapore', servers: 5, status: 'warning', latency: 65 }
  ];

  const networkMetrics = [
    { label: 'Bandwidth Usage', value: 78, maxValue: 100, color: '#2291DD', unit: '%' },
    { label: 'Packet Loss', value: 0.02, maxValue: 1, color: '#EF4444', unit: '%' },
    { label: 'Jitter', value: 2.5, maxValue: 10, color: '#F59E0B', unit: 'ms' },
    { label: 'Throughput', value: 95, maxValue: 100, color: '#10B981', unit: '%' }
  ];

  const securityMetrics = [
    { label: 'Firewall Rules', count: 1247, status: 'active' },
    { label: 'SSL Certificates', count: 89, status: 'valid' },
    { label: 'VPN Connections', count: 156, status: 'active' },
    { label: 'Intrusion Attempts', count: 23, status: 'blocked' }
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

  useEffect(() => {
    const interval = setInterval(() => {
      setInfrastructureData(prev => ({
        ...prev,
        activeServers: Math.max(20, Math.min(24, prev.activeServers + Math.floor((Math.random() - 0.5) * 2))),
        usedStorage: Math.max(80, Math.min(95, prev.usedStorage + (Math.random() - 0.5) * 2)),
        networkLatency: Math.max(20, Math.min(80, prev.networkLatency + (Math.random() - 0.5) * 10)),
        securityScore: Math.max(90, Math.min(100, prev.securityScore + (Math.random() - 0.5) * 2))
      }));
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-text">Infrastructure Overview</h1>
          <p className="text-text-muted mt-1">
            Server clusters, data centers, and network infrastructure monitoring
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
          <span className="text-sm text-green-400">Infrastructure Online</span>
        </div>
      </div>

      {/* Infrastructure Summary */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-bg-navy border border-primary/20 rounded-card p-6"
        >
          <div className="flex items-center justify-between mb-4">
            <Server className="h-6 w-6 text-blue-400" />
            <span className="text-sm text-green-400">+2</span>
          </div>
          <div className="text-2xl font-bold text-text mb-1">
            {infrastructureData.activeServers}/{infrastructureData.totalServers}
          </div>
          <div className="text-sm text-text-muted">Active Servers</div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-bg-navy border border-primary/20 rounded-card p-6"
        >
          <div className="flex items-center justify-between mb-4">
            <HardDrive className="h-6 w-6 text-purple-400" />
            <span className="text-sm text-yellow-400">+1.2%</span>
          </div>
          <div className="text-2xl font-bold text-text mb-1">
            {infrastructureData.usedStorage.toFixed(1)}TB
          </div>
          <div className="text-sm text-text-muted">Storage Used</div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-bg-navy border border-primary/20 rounded-card p-6"
        >
          <div className="flex items-center justify-between mb-4">
            <Wifi className="h-6 w-6 text-green-400" />
            <span className="text-sm text-green-400">-5ms</span>
          </div>
          <div className="text-2xl font-bold text-text mb-1">
            {infrastructureData.networkLatency}ms
          </div>
          <div className="text-sm text-text-muted">Avg Latency</div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-bg-navy border border-primary/20 rounded-card p-6"
        >
          <div className="flex items-center justify-between mb-4">
            <Shield className="h-6 w-6 text-yellow-400" />
            <span className="text-sm text-green-400">+0.3%</span>
          </div>
          <div className="text-2xl font-bold text-text mb-1">
            {infrastructureData.securityScore}%
          </div>
          <div className="text-sm text-text-muted">Security Score</div>
        </motion.div>
      </div>

      {/* Server Clusters */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="bg-bg-navy border border-primary/20 rounded-card p-6"
      >
        <h3 className="text-lg font-semibold text-text mb-6">Server Clusters</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {serverClusters.map((cluster, index) => (
            <motion.div
              key={cluster.name}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.6 + index * 0.1 }}
              className="p-4 bg-bg-space/50 rounded-lg hover:bg-bg-space/70 transition-colors"
            >
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center space-x-2">
                  <span className="text-lg">{getStatusIcon(cluster.status)}</span>
                  <span className="font-medium text-text">{cluster.name}</span>
                </div>
                <span className="text-sm text-text-muted">{cluster.count} servers</span>
              </div>
              
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-text-muted">CPU</span>
                  <div className="flex items-center space-x-2">
                    <div className="w-16 bg-bg-space rounded-full h-2">
                      <div 
                        className="h-2 bg-primary rounded-full" 
                        style={{ width: `${cluster.cpu}%` }}
                      ></div>
                    </div>
                    <span className="text-sm text-text">{cluster.cpu}%</span>
                  </div>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-sm text-text-muted">Memory</span>
                  <div className="flex items-center space-x-2">
                    <div className="w-16 bg-bg-space rounded-full h-2">
                      <div 
                        className="h-2 bg-royal rounded-full" 
                        style={{ width: `${cluster.memory}%` }}
                      ></div>
                    </div>
                    <span className="text-sm text-text">{cluster.memory}%</span>
                  </div>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-sm text-text-muted">Storage</span>
                  <div className="flex items-center space-x-2">
                    <div className="w-16 bg-bg-space rounded-full h-2">
                      <div 
                        className="h-2 bg-accent rounded-full" 
                        style={{ width: `${cluster.storage}%` }}
                      ></div>
                    </div>
                    <span className="text-sm text-text">{cluster.storage}%</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Data Centers and Network Metrics */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="bg-bg-navy border border-primary/20 rounded-card p-6"
        >
          <h3 className="text-lg font-semibold text-text mb-6">Data Centers</h3>
          <div className="space-y-4">
            {dataCenters.map((dc, index) => (
              <motion.div
                key={dc.name}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.8 + index * 0.1 }}
                className="flex items-center justify-between p-4 bg-bg-space/50 rounded-lg"
              >
                <div className="flex items-center space-x-3">
                  <Globe className="h-5 w-5 text-primary" />
                  <div>
                    <div className="font-medium text-text">{dc.name}</div>
                    <div className="text-sm text-text-muted">{dc.location}</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-sm font-medium text-text">{dc.servers} servers</div>
                  <div className="text-xs text-text-muted">{dc.latency}ms latency</div>
                </div>
                <div className={`text-sm font-medium ${getStatusColor(dc.status)}`}>
                  {getStatusIcon(dc.status)}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="bg-bg-navy border border-primary/20 rounded-card p-6"
        >
          <h3 className="text-lg font-semibold text-text mb-6">Network Metrics</h3>
          <div className="grid grid-cols-2 gap-4">
            {networkMetrics.map((metric, index) => (
              <motion.div
                key={metric.label}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.9 + index * 0.1 }}
                className="text-center"
              >
                <ProgressRing
                  value={metric.value}
                  maxValue={metric.maxValue}
                  size={80}
                  strokeWidth={6}
                  color={metric.color}
                  className="mx-auto mb-2"
                />
                <div className="text-sm font-medium text-text mb-1">
                  {metric.value}{metric.unit}
                </div>
                <div className="text-xs text-text-muted">{metric.label}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Security Overview */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.9 }}
        className="bg-bg-navy border border-primary/20 rounded-card p-6"
      >
        <h3 className="text-lg font-semibold text-text mb-6">Security Overview</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {securityMetrics.map((metric, index) => (
            <motion.div
              key={metric.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.0 + index * 0.1 }}
              className="text-center p-4 bg-bg-space/50 rounded-lg"
            >
              <div className="text-2xl font-bold text-text mb-2">
                {metric.count.toLocaleString()}
              </div>
              <div className="text-sm text-text-muted mb-1">{metric.label}</div>
              <div className={`text-xs ${
                metric.status === 'active' || metric.status === 'valid' ? 'text-green-400' : 'text-red-400'
              }`}>
                {metric.status.charAt(0).toUpperCase() + metric.status.slice(1)}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}