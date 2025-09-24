'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Shield, Fingerprint, Key } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { useAuth } from '@/hooks/useAuth';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function AuthModal({ isOpen, onClose }: AuthModalProps) {
  const [credentials, setCredentials] = useState({
    username: '',
    password: '',
    environment: 'Production'
  });
  const [authStep, setAuthStep] = useState<'credentials' | 'biometric' | 'hardware'>('credentials');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const { login } = useAuth();

  const validCredentials = [
    { username: 'admin', password: 'tlgt2024', role: 'administrator', name: 'System Administrator' },
    { username: 'operator', password: 'mcc7admin', role: 'operator', name: 'Operations Manager' },
    { username: 'quantum', password: 'demo123', role: 'specialist', name: 'Quantum Engineer' },
    { username: 'security', password: 'secure456', role: 'security', name: 'Security Specialist' },
    { username: 'executive', password: 'exec789', role: 'executive', name: 'C-Level Executive' },
    { username: 'demo', password: 'demo', role: 'viewer', name: 'Guest User' },
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    try {
      // Validate credentials
      const user = validCredentials.find(
        cred => cred.username === credentials.username && cred.password === credentials.password
      );

      if (!user) {
        throw new Error('Invalid credentials');
      }

      // Simulate authentication delay
      await new Promise(resolve => setTimeout(resolve, 1500));

      // Check if additional auth required
      if (user.role === 'administrator' || user.role === 'security') {
        setAuthStep('biometric');
        return;
      }

      // Complete authentication
      await login(user, credentials.environment);
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Authentication failed');
    } finally {
      setIsLoading(false);
    }
  };

  const handleBiometricAuth = async () => {
    setIsLoading(true);
    try {
      // Simulate biometric scan
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      const user = validCredentials.find(
        cred => cred.username === credentials.username
      );
      
      if (user) {
        await login(user, credentials.environment);
        onClose();
      }
    } catch (err) {
      setError('Biometric authentication failed');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={onClose}
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative w-full max-w-md bg-bg-navy border border-primary/20 rounded-2xl shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-primary/10">
              <div className="flex items-center space-x-3">
                {/* TLGT Logo */}
                <div className="relative">
                  <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                    <div className="w-6 h-6 relative">
                      {/* Atomic orbital animation */}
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
                  <h2 className="text-lg font-semibold text-text">TLGT DIGITAL</h2>
                  <p className="text-sm text-text-muted">Master Control Center 7.0</p>
                </div>
              </div>
              <button
                onClick={onClose}
                className="p-1 text-text-muted hover:text-text rounded-lg transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Content */}
            <div className="p-6">
              {authStep === 'credentials' && (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-text mb-2">
                      Username
                    </label>
                    <Input
                      type="text"
                      value={credentials.username}
                      onChange={(e) => setCredentials(prev => ({ ...prev, username: e.target.value }))}
                      placeholder="Enter username"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-text mb-2">
                      Password
                    </label>
                    <Input
                      type="password"
                      value={credentials.password}
                      onChange={(e) => setCredentials(prev => ({ ...prev, password: e.target.value }))}
                      placeholder="Enter password"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-text mb-2">
                      Environment
                    </label>
                    <Select
                      value={credentials.environment}
                      onChange={(value) => setCredentials(prev => ({ ...prev, environment: value }))}
                      options={[
                        { value: 'Production', label: 'Production' },
                        { value: 'Staging', label: 'Staging' },
                        { value: 'Development', label: 'Development' },
                      ]}
                    />
                  </div>

                  {error && (
                    <div className="p-3 bg-semantic-error/10 border border-semantic-error/20 rounded-lg">
                      <p className="text-sm text-semantic-error">{error}</p>
                    </div>
                  )}

                  <Button
                    type="submit"
                    isLoading={isLoading}
                    className="w-full"
                  >
                    Authenticate
                  </Button>
                </form>
              )}

              {authStep === 'biometric' && (
                <div className="text-center space-y-4">
                  <div className="w-20 h-20 mx-auto bg-primary/10 rounded-full flex items-center justify-center">
                    <Fingerprint className="h-10 w-10 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-lg font-medium text-text">Biometric Authentication</h3>
                    <p className="text-sm text-text-muted mt-1">
                      Please complete biometric verification
                    </p>
                  </div>
                  
                  <Button
                    onClick={handleBiometricAuth}
                    isLoading={isLoading}
                    className="w-full"
                  >
                    {isLoading ? 'Scanning...' : 'Start Biometric Scan'}
                  </Button>
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="p-6 border-t border-primary/10">
              <div className="flex items-center justify-center space-x-2 text-xs text-text-muted">
                <Shield className="h-3 w-3" />
                <span>Secure Connection</span>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}