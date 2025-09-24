'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Settings, User, Shield, Bell, Palette, Database, Globe, Key, Save, RefreshCw } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';

export function SettingsOverview() {
  const [settings, setSettings] = useState({
    // User Settings
    username: 'admin@tlgt.com',
    displayName: 'TLGT Administrator',
    timezone: 'UTC',
    language: 'en',
    
    // Security Settings
    twoFactorEnabled: true,
    sessionTimeout: 30,
    passwordExpiry: 90,
    loginAttempts: 5,
    
    // Notification Settings
    emailNotifications: true,
    pushNotifications: true,
    systemAlerts: true,
    securityAlerts: true,
    
    // Appearance Settings
    theme: 'dark',
    sidebarCollapsed: false,
    animationsEnabled: true,
    compactMode: false,
    
    // System Settings
    autoBackup: true,
    backupFrequency: 'daily',
    logRetention: 90,
    debugMode: false
  });

  const [activeTab, setActiveTab] = useState('general');
  const [isSaving, setIsSaving] = useState(false);

  const tabs = [
    { id: 'general', label: 'General', icon: User },
    { id: 'security', label: 'Security', icon: Shield },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'appearance', label: 'Appearance', icon: Palette },
    { id: 'system', label: 'System', icon: Database }
  ];

  const handleSave = async () => {
    setIsSaving(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    setIsSaving(false);
  };

  const handleReset = () => {
    // Reset to default values
    setSettings({
      username: 'admin@tlgt.com',
      displayName: 'TLGT Administrator',
      timezone: 'UTC',
      language: 'en',
      twoFactorEnabled: true,
      sessionTimeout: 30,
      passwordExpiry: 90,
      loginAttempts: 5,
      emailNotifications: true,
      pushNotifications: true,
      systemAlerts: true,
      securityAlerts: true,
      theme: 'dark',
      sidebarCollapsed: false,
      animationsEnabled: true,
      compactMode: false,
      autoBackup: true,
      backupFrequency: 'daily',
      logRetention: 90,
      debugMode: false
    });
  };

  const renderGeneralSettings = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-text mb-2">Username</label>
          <Input
            value={settings.username}
            onChange={(e) => setSettings(prev => ({ ...prev, username: e.target.value }))}
            placeholder="Enter username"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-text mb-2">Display Name</label>
          <Input
            value={settings.displayName}
            onChange={(e) => setSettings(prev => ({ ...prev, displayName: e.target.value }))}
            placeholder="Enter display name"
          />
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-text mb-2">Timezone</label>
          <Select
            value={settings.timezone}
            onValueChange={(value) => setSettings(prev => ({ ...prev, timezone: value }))}
          >
            <option value="UTC">UTC</option>
            <option value="EST">Eastern Time</option>
            <option value="PST">Pacific Time</option>
            <option value="GMT">Greenwich Mean Time</option>
          </Select>
        </div>
        <div>
          <label className="block text-sm font-medium text-text mb-2">Language</label>
          <Select
            value={settings.language}
            onValueChange={(value) => setSettings(prev => ({ ...prev, language: value }))}
          >
            <option value="en">English</option>
            <option value="es">Spanish</option>
            <option value="fr">French</option>
            <option value="de">German</option>
          </Select>
        </div>
      </div>
    </div>
  );

  const renderSecuritySettings = () => (
    <div className="space-y-6">
      <div className="space-y-4">
        <div className="flex items-center justify-between p-4 bg-bg-space/50 rounded-lg">
          <div>
            <div className="font-medium text-text">Two-Factor Authentication</div>
            <div className="text-sm text-text-muted">Add an extra layer of security to your account</div>
          </div>
          <label className="relative inline-flex items-center cursor-pointer">
            <input
              type="checkbox"
              checked={settings.twoFactorEnabled}
              onChange={(e) => setSettings(prev => ({ ...prev, twoFactorEnabled: e.target.checked }))}
              className="sr-only peer"
            />
            <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary/20 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
          </label>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-text mb-2">Session Timeout (minutes)</label>
            <Input
              type="number"
              value={settings.sessionTimeout}
              onChange={(e) => setSettings(prev => ({ ...prev, sessionTimeout: parseInt(e.target.value) }))}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-text mb-2">Password Expiry (days)</label>
            <Input
              type="number"
              value={settings.passwordExpiry}
              onChange={(e) => setSettings(prev => ({ ...prev, passwordExpiry: parseInt(e.target.value) }))}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-text mb-2">Max Login Attempts</label>
            <Input
              type="number"
              value={settings.loginAttempts}
              onChange={(e) => setSettings(prev => ({ ...prev, loginAttempts: parseInt(e.target.value) }))}
            />
          </div>
        </div>
      </div>
    </div>
  );

  const renderNotificationSettings = () => (
    <div className="space-y-6">
      <div className="space-y-4">
        {[
          { key: 'emailNotifications', label: 'Email Notifications', description: 'Receive notifications via email' },
          { key: 'pushNotifications', label: 'Push Notifications', description: 'Receive push notifications in browser' },
          { key: 'systemAlerts', label: 'System Alerts', description: 'Get notified about system events' },
          { key: 'securityAlerts', label: 'Security Alerts', description: 'Receive security-related notifications' }
        ].map((notification) => (
          <div key={notification.key} className="flex items-center justify-between p-4 bg-bg-space/50 rounded-lg">
            <div>
              <div className="font-medium text-text">{notification.label}</div>
              <div className="text-sm text-text-muted">{notification.description}</div>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={settings[notification.key as keyof typeof settings] as boolean}
                onChange={(e) => setSettings(prev => ({ ...prev, [notification.key]: e.target.checked }))}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary/20 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
            </label>
          </div>
        ))}
      </div>
    </div>
  );

  const renderAppearanceSettings = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-text mb-2">Theme</label>
          <Select
            value={settings.theme}
            onValueChange={(value) => setSettings(prev => ({ ...prev, theme: value }))}
          >
            <option value="dark">Dark</option>
            <option value="light">Light</option>
            <option value="auto">Auto</option>
          </Select>
        </div>
        <div>
          <label className="block text-sm font-medium text-text mb-2">Language</label>
          <Select
            value={settings.language}
            onValueChange={(value) => setSettings(prev => ({ ...prev, language: value }))}
          >
            <option value="en">English</option>
            <option value="es">Spanish</option>
            <option value="fr">French</option>
            <option value="de">German</option>
          </Select>
        </div>
      </div>
      
      <div className="space-y-4">
        {[
          { key: 'sidebarCollapsed', label: 'Collapsed Sidebar', description: 'Start with sidebar collapsed' },
          { key: 'animationsEnabled', label: 'Animations', description: 'Enable smooth animations and transitions' },
          { key: 'compactMode', label: 'Compact Mode', description: 'Use compact spacing and smaller fonts' }
        ].map((setting) => (
          <div key={setting.key} className="flex items-center justify-between p-4 bg-bg-space/50 rounded-lg">
            <div>
              <div className="font-medium text-text">{setting.label}</div>
              <div className="text-sm text-text-muted">{setting.description}</div>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={settings[setting.key as keyof typeof settings] as boolean}
                onChange={(e) => setSettings(prev => ({ ...prev, [setting.key]: e.target.checked }))}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary/20 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
            </label>
          </div>
        ))}
      </div>
    </div>
  );

  const renderSystemSettings = () => (
    <div className="space-y-6">
      <div className="space-y-4">
        <div className="flex items-center justify-between p-4 bg-bg-space/50 rounded-lg">
          <div>
            <div className="font-medium text-text">Auto Backup</div>
            <div className="text-sm text-text-muted">Automatically backup system data</div>
          </div>
          <label className="relative inline-flex items-center cursor-pointer">
            <input
              type="checkbox"
              checked={settings.autoBackup}
              onChange={(e) => setSettings(prev => ({ ...prev, autoBackup: e.target.checked }))}
              className="sr-only peer"
            />
            <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary/20 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
          </label>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-text mb-2">Backup Frequency</label>
            <Select
              value={settings.backupFrequency}
              onValueChange={(value) => setSettings(prev => ({ ...prev, backupFrequency: value }))}
            >
              <option value="hourly">Hourly</option>
              <option value="daily">Daily</option>
              <option value="weekly">Weekly</option>
              <option value="monthly">Monthly</option>
            </Select>
          </div>
          <div>
            <label className="block text-sm font-medium text-text mb-2">Log Retention (days)</label>
            <Input
              type="number"
              value={settings.logRetention}
              onChange={(e) => setSettings(prev => ({ ...prev, logRetention: parseInt(e.target.value) }))}
            />
          </div>
        </div>
        
        <div className="flex items-center justify-between p-4 bg-bg-space/50 rounded-lg">
          <div>
            <div className="font-medium text-text">Debug Mode</div>
            <div className="text-sm text-text-muted">Enable detailed logging and debugging information</div>
          </div>
          <label className="relative inline-flex items-center cursor-pointer">
            <input
              type="checkbox"
              checked={settings.debugMode}
              onChange={(e) => setSettings(prev => ({ ...prev, debugMode: e.target.checked }))}
              className="sr-only peer"
            />
            <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary/20 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
          </label>
        </div>
      </div>
    </div>
  );

  const renderTabContent = () => {
    switch (activeTab) {
      case 'general': return renderGeneralSettings();
      case 'security': return renderSecuritySettings();
      case 'notifications': return renderNotificationSettings();
      case 'appearance': return renderAppearanceSettings();
      case 'system': return renderSystemSettings();
      default: return renderGeneralSettings();
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-text">Settings</h1>
          <p className="text-text-muted mt-1">
            Configure your account preferences and system settings
          </p>
        </div>
        <div className="flex items-center space-x-3">
          <Button
            variant="outline"
            onClick={handleReset}
            disabled={isSaving}
          >
            <RefreshCw className="h-4 w-4 mr-2" />
            Reset
          </Button>
          <Button
            onClick={handleSave}
            disabled={isSaving}
          >
            {isSaving ? (
              <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
            ) : (
              <Save className="h-4 w-4 mr-2" />
            )}
            {isSaving ? 'Saving...' : 'Save Changes'}
          </Button>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-primary/20">
        <nav className="-mb-px flex space-x-8">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center space-x-2 py-2 px-1 border-b-2 font-medium text-sm ${
                activeTab === tab.id
                  ? 'border-primary text-primary'
                  : 'border-transparent text-text-muted hover:text-text hover:border-primary/50'
              }`}
            >
              <tab.icon className="h-4 w-4" />
              <span>{tab.label}</span>
            </button>
          ))}
        </nav>
      </div>

      {/* Tab Content */}
      <motion.div
        key={activeTab}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="bg-bg-navy border border-primary/20 rounded-card p-6"
      >
        {renderTabContent()}
      </motion.div>
    </div>
  );
}