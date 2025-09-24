'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Activity, Cpu, Zap, Brain } from 'lucide-react';
import { ProgressRing } from '@/components/charts/ProgressRing';

export function QuantumOverview() {
  const [quantumState, setQuantumState] = useState({
    coherence: 94.2,
    entanglement: 87.5,
    superposition: 91.8,
    decoherence: 2.1
  });

  const quantumMetrics = [
    {
      label: 'Quantum Coherence',
      value: quantumState.coherence,
      maxValue: 100,
      color: '#2291DD',
      icon: Activity,
      description: 'Maintained quantum state stability'
    },
    {
      label: 'Entanglement Rate',
      value: quantumState.entanglement,
      maxValue: 100,
      color: '#8628CF',
      icon: Brain,
      description: 'Quantum particle correlation efficiency'
    },
    {
      label: 'Superposition Index',
      value: quantumState.superposition,
      maxValue: 100,
      color: '#1847C3',
      icon: Zap,
      description: 'Multi-state quantum processing capability'
    },
    {
      label: 'Decoherence Level',
      value: quantumState.decoherence,
      maxValue: 10,
      color: '#EF4444',
      icon: Cpu,
      description: 'Quantum state degradation (lower is better)'
    }
  ];

  const quantumOperations = [
    {
      id: 'qft-001',
      name: 'Quantum Fourier Transform',
      status: 'running',
      progress: 67,
      qubits: 2048,
      duration: '2.3s'
    },
    {
      id: 'grover-002',
      name: 'Grover Search Algorithm',
      status: 'completed',
      progress: 100,
      qubits: 1024,
      duration: '1.8s'
    },
    {
      id: 'shor-003',
      name: 'Shor Factorization',
      status: 'queued',
      progress: 0,
      qubits: 4096,
      duration: '15.2s'
    },
    {
      id: 'vqe-004',
      name: 'Variational Quantum Eigensolver',
      status: 'running',
      progress: 34,
      qubits: 512,
      duration: '8.7s'
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'running': return 'text-green-400';
      case 'completed': return 'text-blue-400';
      case 'queued': return 'text-yellow-400';
      case 'error': return 'text-red-400';
      default: return 'text-text-muted';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'running': return '🔄';
      case 'completed': return '✅';
      case 'queued': return '⏳';
      case 'error': return '❌';
      default: return '⏸️';
    }
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setQuantumState(prev => ({
        coherence: Math.max(85, Math.min(100, prev.coherence + (Math.random() - 0.5) * 2)),
        entanglement: Math.max(80, Math.min(100, prev.entanglement + (Math.random() - 0.5) * 3)),
        superposition: Math.max(85, Math.min(100, prev.superposition + (Math.random() - 0.5) * 2.5)),
        decoherence: Math.max(0, Math.min(10, prev.decoherence + (Math.random() - 0.5) * 0.5))
      }));
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-text">Quantum Computing Overview</h1>
          <p className="text-text-muted mt-1">
            Real-time quantum processing and algorithm execution
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
          <span className="text-sm text-green-400">Quantum System Online</span>
        </div>
      </div>

      {/* Quantum Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {quantumMetrics.map((metric, index) => (
          <motion.div
            key={metric.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-bg-navy border border-primary/20 rounded-card p-6 hover:border-primary/40 transition-colors"
          >
            <div className="flex items-center justify-between mb-4">
              <metric.icon className="h-6 w-6 text-primary" />
              <div className="text-right">
                <div className="text-2xl font-bold text-text">
                  {metric.value.toFixed(1)}%
                </div>
                <div className="text-xs text-text-muted">
                  {metric.maxValue === 10 ? 'Level' : 'Efficiency'}
                </div>
              </div>
            </div>
            <div className="mb-3">
              <ProgressRing
                value={metric.value}
                maxValue={metric.maxValue}
                size={80}
                strokeWidth={6}
                color={metric.color}
                className="mx-auto"
              />
            </div>
            <div className="text-sm font-medium text-text mb-1">{metric.label}</div>
            <div className="text-xs text-text-muted">{metric.description}</div>
          </motion.div>
        ))}
      </div>

      {/* Quantum Operations */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="bg-bg-navy border border-primary/20 rounded-card p-6"
      >
        <h3 className="text-lg font-semibold text-text mb-6">Active Quantum Operations</h3>
        <div className="space-y-4">
          {quantumOperations.map((operation, index) => (
            <motion.div
              key={operation.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 + index * 0.1 }}
              className="flex items-center justify-between p-4 bg-bg-space/50 rounded-lg hover:bg-bg-space/70 transition-colors"
            >
              <div className="flex items-center space-x-4">
                <span className="text-2xl">{getStatusIcon(operation.status)}</span>
                <div>
                  <div className="font-medium text-text">{operation.name}</div>
                  <div className="text-sm text-text-muted">
                    ID: {operation.id} • {operation.qubits.toLocaleString()} qubits
                  </div>
                </div>
              </div>
              
              <div className="flex items-center space-x-6">
                <div className="text-right">
                  <div className="text-sm font-medium text-text">{operation.duration}</div>
                  <div className="text-xs text-text-muted">Duration</div>
                </div>
                
                <div className="w-24">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs text-text-muted">Progress</span>
                    <span className="text-xs text-text">{operation.progress}%</span>
                  </div>
                  <div className="w-full bg-bg-space rounded-full h-2">
                    <motion.div
                      className="h-2 bg-primary rounded-full"
                      initial={{ width: 0 }}
                      animate={{ width: `${operation.progress}%` }}
                      transition={{ duration: 1, delay: 0.5 + index * 0.1 }}
                    />
                  </div>
                </div>
                
                <div className={`text-sm font-medium ${getStatusColor(operation.status)}`}>
                  {operation.status.charAt(0).toUpperCase() + operation.status.slice(1)}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Quantum State Visualization */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
        className="bg-bg-navy border border-primary/20 rounded-card p-6"
      >
        <h3 className="text-lg font-semibold text-text mb-4">Quantum State Visualization</h3>
        <div className="relative h-64 bg-bg-space/30 rounded-lg overflow-hidden">
          <div className="absolute inset-0 flex items-center justify-center">
            <motion.div
              className="relative"
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            >
              {/* Quantum orbital rings */}
              <div className="absolute inset-0 w-32 h-32 border border-primary/30 rounded-full"></div>
              <div className="absolute inset-4 w-24 h-24 border border-royal/40 rounded-full"></div>
              <div className="absolute inset-8 w-16 h-16 border border-accent/50 rounded-full"></div>
              
              {/* Quantum particles */}
              <motion.div
                className="absolute w-3 h-3 bg-primary rounded-full"
                animate={{
                  x: [0, 16, 0, -16, 0],
                  y: [0, 0, 16, 0, -16]
                }}
                transition={{ duration: 3, repeat: Infinity }}
              />
              <motion.div
                className="absolute w-2 h-2 bg-royal rounded-full"
                animate={{
                  x: [0, -12, 0, 12, 0],
                  y: [0, 0, -12, 0, 12]
                }}
                transition={{ duration: 4, repeat: Infinity }}
              />
              <motion.div
                className="absolute w-2 h-2 bg-accent rounded-full"
                animate={{
                  x: [0, 8, 0, -8, 0],
                  y: [0, 0, 8, 0, -8]
                }}
                transition={{ duration: 2.5, repeat: Infinity }}
              />
            </motion.div>
          </div>
          
          <div className="absolute bottom-4 left-4 text-xs text-text-muted">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-1">
                <div className="w-2 h-2 bg-primary rounded-full"></div>
                <span>Primary Qubits</span>
              </div>
              <div className="flex items-center space-x-1">
                <div className="w-2 h-2 bg-royal rounded-full"></div>
                <span>Entangled Pairs</span>
              </div>
              <div className="flex items-center space-x-1">
                <div className="w-2 h-2 bg-accent rounded-full"></div>
                <span>Superposition States</span>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}