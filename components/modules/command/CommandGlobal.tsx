'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Terminal, Zap, Globe, Database, Shield, Settings, User, HelpCircle, X } from 'lucide-react';
import { Input } from '@/components/ui/Input';

export function CommandGlobal() {
  const [query, setQuery] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const commands = [
    {
      id: 'weather',
      title: 'Weather Search',
      description: 'Search for weather information in any city',
      icon: Globe,
      category: 'Weather',
      shortcut: 'Ctrl+W',
      action: () => console.log('Weather search')
    },
    {
      id: 'quantum',
      title: 'Quantum Operations',
      description: 'Access quantum computing operations and algorithms',
      icon: Zap,
      category: 'Quantum',
      shortcut: 'Ctrl+Q',
      action: () => console.log('Quantum operations')
    },
    {
      id: 'crypto',
      title: 'Cryptocurrency Analysis',
      description: 'View real-time crypto market data and portfolio',
      icon: Database,
      category: 'Crypto',
      shortcut: 'Ctrl+C',
      action: () => console.log('Crypto analysis')
    },
    {
      id: 'security',
      title: 'Security Dashboard',
      description: 'Access security monitoring and compliance tools',
      icon: Shield,
      category: 'Security',
      shortcut: 'Ctrl+S',
      action: () => console.log('Security dashboard')
    },
    {
      id: 'settings',
      title: 'System Settings',
      description: 'Configure system preferences and user settings',
      icon: Settings,
      category: 'System',
      shortcut: 'Ctrl+,',
      action: () => console.log('Settings')
    },
    {
      id: 'profile',
      title: 'User Profile',
      description: 'View and edit your user profile information',
      icon: User,
      category: 'User',
      shortcut: 'Ctrl+P',
      action: () => console.log('User profile')
    },
    {
      id: 'help',
      title: 'Help & Documentation',
      description: 'Access help documentation and support resources',
      icon: HelpCircle,
      category: 'Help',
      shortcut: 'Ctrl+H',
      action: () => console.log('Help')
    }
  ];

  const filteredCommands = commands.filter(command =>
    command.title.toLowerCase().includes(query.toLowerCase()) ||
    command.description.toLowerCase().includes(query.toLowerCase()) ||
    command.category.toLowerCase().includes(query.toLowerCase())
  );

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (!isOpen) return;

    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault();
        setSelectedIndex(prev => (prev + 1) % filteredCommands.length);
        break;
      case 'ArrowUp':
        e.preventDefault();
        setSelectedIndex(prev => (prev - 1 + filteredCommands.length) % filteredCommands.length);
        break;
      case 'Enter':
        e.preventDefault();
        if (filteredCommands[selectedIndex]) {
          filteredCommands[selectedIndex].action();
          setIsOpen(false);
          setQuery('');
        }
        break;
      case 'Escape':
        e.preventDefault();
        setIsOpen(false);
        setQuery('');
        break;
    }
  };

  const handleCommandClick = (command: typeof commands[0]) => {
    command.action();
    setIsOpen(false);
    setQuery('');
  };

  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (e.ctrlKey && e.key === 'k') {
        e.preventDefault();
        setIsOpen(true);
        setTimeout(() => inputRef.current?.focus(), 100);
      }
    };

    document.addEventListener('keydown', handleKeyPress);
    return () => document.removeEventListener('keydown', handleKeyPress);
  }, []);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-text">Global Command Center</h1>
          <p className="text-text-muted mt-1">
            Quick access to all system functions and navigation
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
          <span className="text-sm text-green-400">Command Ready</span>
        </div>
      </div>

      {/* Command Palette */}
      <div className="relative">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-text-muted" />
          <Input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleKeyDown}
            onFocus={() => setIsOpen(true)}
            placeholder="Search commands, modules, or functions... (Ctrl+K)"
            className="pl-10 pr-4 py-3 text-lg"
          />
        </div>

        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="absolute top-full left-0 right-0 mt-2 bg-bg-navy border border-primary/20 rounded-card shadow-xl z-50 max-h-96 overflow-y-auto"
            >
              {filteredCommands.length > 0 ? (
                <div className="p-2">
                  {filteredCommands.map((command, index) => (
                    <motion.div
                      key={command.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05 }}
                      onClick={() => handleCommandClick(command)}
                      className={`flex items-center space-x-3 p-3 rounded-lg cursor-pointer transition-colors ${
                        index === selectedIndex
                          ? 'bg-primary/20 text-primary'
                          : 'hover:bg-bg-space/50'
                      }`}
                    >
                      <command.icon className="h-5 w-5 text-primary" />
                      <div className="flex-1">
                        <div className="font-medium text-text">{command.title}</div>
                        <div className="text-sm text-text-muted">{command.description}</div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <span className="text-xs text-text-muted bg-bg-space px-2 py-1 rounded">
                          {command.category}
                        </span>
                        <span className="text-xs text-text-muted">
                          {command.shortcut}
                        </span>
                      </div>
                    </motion.div>
                  ))}
                </div>
              ) : (
                <div className="p-8 text-center">
                  <Terminal className="h-12 w-12 text-text-muted mx-auto mb-4" />
                  <div className="text-text-muted">No commands found</div>
                  <div className="text-sm text-text-muted mt-1">
                    Try searching for "weather", "crypto", or "settings"
                  </div>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {commands.slice(0, 6).map((command, index) => (
          <motion.div
            key={command.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            onClick={() => handleCommandClick(command)}
            className="bg-bg-navy border border-primary/20 rounded-card p-6 hover:border-primary/40 transition-colors cursor-pointer group"
          >
            <div className="flex items-center space-x-4 mb-4">
              <div className="p-3 bg-primary/10 rounded-lg group-hover:bg-primary/20 transition-colors">
                <command.icon className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-text">{command.title}</h3>
                <p className="text-sm text-text-muted">{command.category}</p>
              </div>
            </div>
            <p className="text-sm text-text-muted mb-4">{command.description}</p>
            <div className="flex items-center justify-between">
              <span className="text-xs text-text-muted bg-bg-space px-2 py-1 rounded">
                {command.shortcut}
              </span>
              <span className="text-xs text-primary group-hover:text-primary/80">
                Click to execute →
              </span>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Recent Commands */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="bg-bg-navy border border-primary/20 rounded-card p-6"
      >
        <h3 className="text-lg font-semibold text-text mb-4">Recent Commands</h3>
        <div className="space-y-2">
          {[
            { command: 'Weather Search', query: 'New York', time: '2 minutes ago' },
            { command: 'Crypto Analysis', query: 'Bitcoin', time: '5 minutes ago' },
            { command: 'Security Dashboard', query: '', time: '10 minutes ago' },
            { command: 'System Settings', query: '', time: '15 minutes ago' }
          ].map((recent, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.7 + index * 0.1 }}
              className="flex items-center justify-between p-3 bg-bg-space/50 rounded-lg hover:bg-bg-space/70 transition-colors cursor-pointer"
            >
              <div className="flex items-center space-x-3">
                <Terminal className="h-4 w-4 text-primary" />
                <div>
                  <div className="text-sm font-medium text-text">{recent.command}</div>
                  {recent.query && (
                    <div className="text-xs text-text-muted">Query: "{recent.query}"</div>
                  )}
                </div>
              </div>
              <div className="text-xs text-text-muted">{recent.time}</div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Keyboard Shortcuts */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
        className="bg-bg-navy border border-primary/20 rounded-card p-6"
      >
        <h3 className="text-lg font-semibold text-text mb-4">Keyboard Shortcuts</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[
            { key: 'Ctrl+K', description: 'Open command palette' },
            { key: 'Ctrl+W', description: 'Weather search' },
            { key: 'Ctrl+Q', description: 'Quantum operations' },
            { key: 'Ctrl+C', description: 'Crypto analysis' },
            { key: 'Ctrl+S', description: 'Security dashboard' },
            { key: 'Ctrl+,', description: 'Settings' },
            { key: 'Ctrl+P', description: 'User profile' },
            { key: 'Ctrl+H', description: 'Help & documentation' }
          ].map((shortcut, index) => (
            <motion.div
              key={shortcut.key}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.9 + index * 0.05 }}
              className="flex items-center justify-between p-3 bg-bg-space/50 rounded-lg"
            >
              <span className="text-sm text-text-muted">{shortcut.description}</span>
              <span className="text-xs text-primary bg-bg-space px-2 py-1 rounded font-mono">
                {shortcut.key}
              </span>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}