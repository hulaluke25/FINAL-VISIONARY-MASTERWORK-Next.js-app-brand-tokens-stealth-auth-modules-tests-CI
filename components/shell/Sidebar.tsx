'use client';

import { motion } from 'framer-motion';
import { useAuth } from '@/hooks/useAuth';

interface SidebarProps {
  currentModule: string;
  onModuleChange: (module: string) => void;
}

export function Sidebar({ currentModule, onModuleChange }: SidebarProps) {
  const { user } = useAuth();

  const navigationItems = [
    {
      section: 'Core Systems',
      items: [
        { id: 'executive', label: 'Executive Dashboard', icon: '📊', badge: '12' },
        { id: 'quantum', label: 'Quantum Control', icon: '⚛️', status: 'active' },
        { id: 'onlyfans', label: 'Creator Network', icon: '👥', badge: '4.8K' },
      ]
    },
    {
      section: 'Operations',
      items: [
        { id: 'crypto', label: 'Cryptocurrency', icon: '₿', status: 'warning' },
        { id: 'ecommerce', label: 'E-commerce', icon: '🛒', badge: '156' },
        { id: 'observability', label: 'Observability', icon: '📈', status: 'active' },
      ]
    },
    {
      section: 'Infrastructure',
      items: [
        { id: 'infrastructure', label: 'Kubernetes', icon: '🏗️', status: 'degraded' },
        { id: 'compliance', label: 'Compliance', icon: '🔒', status: 'active' },
      ]
    },
    {
      section: 'Administration',
      items: [
        { id: 'settings', label: 'Settings', icon: '⚙️' },
        { id: 'command', label: 'Global Command', icon: '🎯', status: 'critical' },
      ]
    }
  ];

  return (
    <aside className="w-sidebar bg-bg-navy border-r border-primary/20 flex flex-col">
      {/* Header */}
      <div className="p-6 border-b border-primary/10">
        <div className="flex items-center space-x-3">
          {/* TLGT Logo */}
          <div className="relative">
            <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
              <div className="w-6 h-6 relative">
                <motion.div
                  className="absolute inset-0 border border-primary rounded-full"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                />
                <motion.div
                  className="absolute top-1/2 left-1/2 w-1 h-1 bg-primary rounded-full transform -translate-x-1/2 -translate-y-1/2"
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
              </div>
            </div>
          </div>
          <div>
            <div className="text-lg font-bold text-text">TLGT</div>
            <div className="text-xs text-text-muted">MCC 7.0</div>
          </div>
        </div>
      </div>

      {/* Live Activity */}
      <div className="p-6 border-b border-primary/10">
        <div className="flex items-center space-x-2">
          <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
          <span className="text-lg font-bold text-text">247</span>
          <span className="text-xs text-text-muted uppercase tracking-wider">Live Operations</span>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-6 space-y-6">
        {navigationItems.map((section) => (
          <div key={section.section}>
            <div className="text-xs font-bold text-text-muted uppercase tracking-wider mb-3">
              {section.section}
            </div>
            <div className="space-y-1">
              {section.items.map((item) => (
                <button
                  key={item.id}
                  onClick={() => onModuleChange(item.id)}
                  className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg text-sm transition-colors ${
                    currentModule === item.id
                      ? 'bg-primary/12 text-primary border-l-2 border-primary'
                      : 'text-text-muted hover:text-text hover:bg-primary/8'
                  }`}
                >
                  <span className="text-lg">{item.icon}</span>
                  <span className="flex-1 text-left">{item.label}</span>
                  {item.badge && (
                    <span className="bg-primary text-white text-xs px-2 py-1 rounded-full">
                      {item.badge}
                    </span>
                  )}
                  {item.status && (
                    <div className={`w-2 h-2 rounded-full ${
                      item.status === 'active' ? 'bg-green-400' :
                      item.status === 'warning' ? 'bg-yellow-400' :
                      item.status === 'degraded' ? 'bg-yellow-400 animate-pulse' :
                      item.status === 'critical' ? 'bg-red-400 animate-pulse' : ''
                    }`}></div>
                  )}
                </button>
              ))}
            </div>
          </div>
        ))}
      </nav>

      {/* System Status */}
      <div className="p-6 border-t border-primary/10">
        <div className="text-xs font-bold text-text-muted uppercase tracking-wider mb-3">
          System Health
        </div>
        <div className="space-y-3">
          <div className="flex items-center space-x-2">
            <span className="text-xs text-text-muted w-8">CPU</span>
            <div className="flex-1 h-1 bg-primary/20 rounded-full overflow-hidden">
              <div className="h-full bg-gradient-to-r from-green-400 to-yellow-400 w-3/5"></div>
            </div>
            <span className="text-xs text-text">38.5%</span>
          </div>
          <div className="flex items-center space-x-2">
            <span className="text-xs text-text-muted w-8">RAM</span>
            <div className="flex-1 h-1 bg-primary/20 rounded-full overflow-hidden">
              <div className="h-full bg-gradient-to-r from-green-400 to-yellow-400 w-2/3"></div>
            </div>
            <span className="text-xs text-text">62.3%</span>
          </div>
        </div>
      </div>
    </aside>
  );
}