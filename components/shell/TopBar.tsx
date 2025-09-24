'use client';

import { useState } from 'react';
import { Search, Bell, LogOut } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';

interface TopBarProps {
  currentModule: string;
}

export function TopBar({ currentModule }: TopBarProps) {
  const { user, logout } = useAuth();
  const [commandInput, setCommandInput] = useState('');

  const moduleTitles = {
    executive: 'Executive Dashboard',
    quantum: 'Quantum Control Center',
    onlyfans: 'Creator Network Management',
    crypto: 'Cryptocurrency Operations',
    ecommerce: 'E-commerce Network',
    observability: 'System Observability',
    infrastructure: 'Infrastructure Management',
    compliance: 'Compliance & Security',
    settings: 'System Administration',
    command: 'Global Command Center',
  };

  return (
    <header className="h-topbar bg-bg-navy border-b border-primary/20 flex items-center justify-between px-6">
      {/* Breadcrumb */}
      <div className="flex items-center space-x-2 text-sm text-text-muted">
        <span>TLGT Operations</span>
        <span>›</span>
        <span className="text-text font-semibold">{moduleTitles[currentModule as keyof typeof moduleTitles]}</span>
      </div>

      {/* Command Bar */}
      <div className="flex-1 max-w-md mx-8">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-text-muted" />
          <input
            type="text"
            value={commandInput}
            onChange={(e) => setCommandInput(e.target.value)}
            placeholder="Quick command or search..."
            className="w-full pl-10 pr-4 py-2 bg-primary/8 border border-primary/20 rounded-button text-text placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
          />
        </div>
      </div>

      {/* Controls */}
      <div className="flex items-center space-x-4">
        {/* Notifications */}
        <button className="relative p-2 text-text-muted hover:text-text hover:bg-primary/8 rounded-lg transition-colors">
          <Bell className="h-5 w-5" />
          <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
            3
          </span>
        </button>

        {/* User Menu */}
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-gradient-to-r from-primary to-accent rounded-full flex items-center justify-center">
            <span className="text-white text-sm font-bold">
              {user?.name.split(' ').map(n => n[0]).join('') || 'U'}
            </span>
          </div>
          <div className="text-sm">
            <div className="text-text font-semibold">{user?.name || 'User'}</div>
            <div className="text-text-muted text-xs uppercase tracking-wider">{user?.role || 'Role'}</div>
          </div>
          <button
            onClick={logout}
            className="flex items-center space-x-1 px-3 py-1 text-text-muted hover:text-text hover:bg-primary/8 rounded-lg transition-colors"
          >
            <LogOut className="h-4 w-4" />
            <span className="text-sm">Logout</span>
          </button>
        </div>
      </div>
    </header>
  );
}