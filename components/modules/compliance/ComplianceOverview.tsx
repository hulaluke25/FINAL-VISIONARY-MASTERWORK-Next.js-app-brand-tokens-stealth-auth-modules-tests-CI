'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Shield, CheckCircle, AlertTriangle, Clock, FileText, Lock, Eye, Database } from 'lucide-react';
import { ProgressRing } from '@/components/charts/ProgressRing';

export function ComplianceOverview() {
  const [complianceData, setComplianceData] = useState({
    overallScore: 94.7,
    gdprCompliance: 98.2,
    soxCompliance: 91.5,
    hipaaCompliance: 96.8,
    iso27001: 95.3
  });

  const complianceFrameworks = [
    {
      name: 'GDPR',
      status: 'compliant',
      score: complianceData.gdprCompliance,
      lastAudit: '2024-01-15',
      nextAudit: '2024-07-15',
      requirements: 47,
      completed: 46,
      color: '#10B981'
    },
    {
      name: 'SOX',
      status: 'compliant',
      score: complianceData.soxCompliance,
      lastAudit: '2024-01-10',
      nextAudit: '2024-04-10',
      requirements: 32,
      completed: 30,
      color: '#3B82F6'
    },
    {
      name: 'HIPAA',
      status: 'compliant',
      score: complianceData.hipaaCompliance,
      lastAudit: '2024-01-20',
      nextAudit: '2024-07-20',
      requirements: 28,
      completed: 27,
      color: '#8B5CF6'
    },
    {
      name: 'ISO 27001',
      status: 'compliant',
      score: complianceData.iso27001,
      lastAudit: '2024-01-05',
      nextAudit: '2024-07-05',
      requirements: 114,
      completed: 109,
      color: '#F59E0B'
    }
  ];

  const auditLogs = [
    {
      id: 'audit-001',
      type: 'Data Access',
      user: 'john.doe@company.com',
      action: 'Viewed customer data',
      timestamp: '2024-01-20 14:30:25',
      status: 'approved',
      compliance: 'GDPR'
    },
    {
      id: 'audit-002',
      type: 'System Change',
      user: 'admin@company.com',
      action: 'Modified security settings',
      timestamp: '2024-01-20 13:45:12',
      status: 'approved',
      compliance: 'SOX'
    },
    {
      id: 'audit-003',
      type: 'Data Export',
      user: 'analyst@company.com',
      action: 'Exported financial data',
      timestamp: '2024-01-20 12:15:33',
      status: 'pending',
      compliance: 'SOX'
    },
    {
      id: 'audit-004',
      type: 'Access Request',
      user: 'contractor@company.com',
      action: 'Requested database access',
      timestamp: '2024-01-20 11:20:45',
      status: 'rejected',
      compliance: 'HIPAA'
    }
  ];

  const riskAssessments = [
    {
      category: 'Data Privacy',
      riskLevel: 'low',
      score: 85,
      lastAssessment: '2024-01-15',
      mitigation: 'Encryption at rest and in transit'
    },
    {
      category: 'Access Control',
      riskLevel: 'medium',
      score: 72,
      lastAssessment: '2024-01-10',
      mitigation: 'Multi-factor authentication required'
    },
    {
      category: 'Data Retention',
      riskLevel: 'low',
      score: 90,
      lastAssessment: '2024-01-12',
      mitigation: 'Automated data lifecycle management'
    },
    {
      category: 'Incident Response',
      riskLevel: 'low',
      score: 88,
      lastAssessment: '2024-01-08',
      mitigation: '24/7 monitoring and response team'
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'compliant': return 'text-green-400';
      case 'non-compliant': return 'text-red-400';
      case 'in-progress': return 'text-yellow-400';
      default: return 'text-text-muted';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'compliant': return '✅';
      case 'non-compliant': return '❌';
      case 'in-progress': return '🔄';
      default: return '⏸️';
    }
  };

  const getRiskColor = (riskLevel: string) => {
    switch (riskLevel) {
      case 'low': return 'text-green-400';
      case 'medium': return 'text-yellow-400';
      case 'high': return 'text-red-400';
      default: return 'text-text-muted';
    }
  };

  const getAuditStatusColor = (status: string) => {
    switch (status) {
      case 'approved': return 'text-green-400 bg-green-400/10';
      case 'pending': return 'text-yellow-400 bg-yellow-400/10';
      case 'rejected': return 'text-red-400 bg-red-400/10';
      default: return 'text-text-muted bg-text-muted/10';
    }
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setComplianceData(prev => ({
        overallScore: Math.max(90, Math.min(100, prev.overallScore + (Math.random() - 0.5) * 0.5)),
        gdprCompliance: Math.max(95, Math.min(100, prev.gdprCompliance + (Math.random() - 0.5) * 0.3)),
        soxCompliance: Math.max(85, Math.min(100, prev.soxCompliance + (Math.random() - 0.5) * 0.4)),
        hipaaCompliance: Math.max(90, Math.min(100, prev.hipaaCompliance + (Math.random() - 0.5) * 0.3)),
        iso27001: Math.max(90, Math.min(100, prev.iso27001 + (Math.random() - 0.5) * 0.3))
      }));
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-text">Compliance Overview</h1>
          <p className="text-text-muted mt-1">
            Regulatory compliance monitoring and audit trail management
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
          <span className="text-sm text-green-400">Compliance Active</span>
        </div>
      </div>

      {/* Overall Compliance Score */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-bg-navy border border-primary/20 rounded-card p-6"
      >
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-text">Overall Compliance Score</h3>
          <div className="flex items-center space-x-2">
            <Shield className="h-5 w-5 text-green-400" />
            <span className="text-sm text-green-400">Excellent</span>
          </div>
        </div>
        <div className="flex items-center justify-center">
          <ProgressRing
            value={complianceData.overallScore}
            maxValue={100}
            size={200}
            strokeWidth={12}
            color="#10B981"
            className="mx-auto"
          />
          <div className="absolute text-center">
            <div className="text-4xl font-bold text-text">{complianceData.overallScore}%</div>
            <div className="text-sm text-text-muted">Compliance Score</div>
          </div>
        </div>
      </motion.div>

      {/* Compliance Frameworks */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {complianceFrameworks.map((framework, index) => (
          <motion.div
            key={framework.name}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 + index * 0.1 }}
            className="bg-bg-navy border border-primary/20 rounded-card p-6 hover:border-primary/40 transition-colors"
          >
            <div className="flex items-center justify-between mb-4">
              <span className="text-lg">{getStatusIcon(framework.status)}</span>
              <div className={`text-sm font-medium ${getStatusColor(framework.status)}`}>
                {framework.status.charAt(0).toUpperCase() + framework.status.slice(1)}
              </div>
            </div>
            
            <div className="text-center mb-4">
              <ProgressRing
                value={framework.score}
                maxValue={100}
                size={80}
                strokeWidth={6}
                color={framework.color}
                className="mx-auto"
              />
              <div className="mt-2 text-2xl font-bold text-text">{framework.score}%</div>
            </div>
            
            <div className="text-center">
              <div className="text-lg font-semibold text-text mb-2">{framework.name}</div>
              <div className="text-sm text-text-muted mb-2">
                {framework.completed}/{framework.requirements} requirements
              </div>
              <div className="text-xs text-text-muted">
                Next audit: {framework.nextAudit}
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Risk Assessments and Audit Logs */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="bg-bg-navy border border-primary/20 rounded-card p-6"
        >
          <h3 className="text-lg font-semibold text-text mb-6">Risk Assessments</h3>
          <div className="space-y-4">
            {riskAssessments.map((risk, index) => (
              <motion.div
                key={risk.category}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.7 + index * 0.1 }}
                className="p-4 bg-bg-space/50 rounded-lg"
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="font-medium text-text">{risk.category}</div>
                  <div className={`text-sm font-medium ${getRiskColor(risk.riskLevel)}`}>
                    {risk.riskLevel.toUpperCase()}
                  </div>
                </div>
                <div className="flex items-center justify-between mb-2">
                  <div className="text-sm text-text-muted">Risk Score: {risk.score}/100</div>
                  <div className="text-xs text-text-muted">Last: {risk.lastAssessment}</div>
                </div>
                <div className="text-xs text-text-muted">{risk.mitigation}</div>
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
          <h3 className="text-lg font-semibold text-text mb-6">Recent Audit Logs</h3>
          <div className="space-y-3">
            {auditLogs.map((log, index) => (
              <motion.div
                key={log.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.8 + index * 0.1 }}
                className="p-3 bg-bg-space/50 rounded-lg"
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center space-x-2">
                    <span className={`px-2 py-1 rounded text-xs font-medium ${getAuditStatusColor(log.status)}`}>
                      {log.status.toUpperCase()}
                    </span>
                    <span className="text-xs text-text-muted">{log.compliance}</span>
                  </div>
                  <span className="text-xs text-text-muted">{log.timestamp}</span>
                </div>
                <div className="text-sm text-text mb-1">{log.action}</div>
                <div className="text-xs text-text-muted">User: {log.user}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Compliance Metrics */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
        className="bg-bg-navy border border-primary/20 rounded-card p-6"
      >
        <h3 className="text-lg font-semibold text-text mb-6">Compliance Metrics</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { label: 'Data Breaches', value: 0, icon: Shield, color: 'text-green-400' },
            { label: 'Privacy Violations', value: 0, icon: Eye, color: 'text-green-400' },
            { label: 'Access Violations', value: 3, icon: Lock, color: 'text-yellow-400' },
            { label: 'Audit Findings', value: 7, icon: FileText, color: 'text-blue-400' }
          ].map((metric, index) => (
            <motion.div
              key={metric.label}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.9 + index * 0.1 }}
              className="text-center p-4 bg-bg-space/50 rounded-lg"
            >
              <metric.icon className={`h-8 w-8 mx-auto mb-2 ${metric.color}`} />
              <div className="text-2xl font-bold text-text mb-1">{metric.value}</div>
              <div className="text-sm text-text-muted">{metric.label}</div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}