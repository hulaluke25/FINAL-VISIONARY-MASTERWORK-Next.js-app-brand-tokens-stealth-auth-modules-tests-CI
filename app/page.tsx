'use client';

import { useState, useEffect } from 'react';
import { WeatherApp } from '@/components/weather/WeatherApp';
import { AuthModal } from '@/components/auth/AuthModal';
import { CommandCenter } from '@/components/shell/CommandCenter';
import { useAuth } from '@/hooks/useAuth';

export default function HomePage() {
  const [showAuthModal, setShowAuthModal] = useState(false);
  const { isAuthenticated } = useAuth();

  const handleAuthTrigger = () => {
    setShowAuthModal(true);
  };

  const handleAuthClose = () => {
    setShowAuthModal(false);
  };

  if (isAuthenticated) {
    return <CommandCenter />;
  }

  return (
    <>
      <WeatherApp onAuthTrigger={handleAuthTrigger} />
      <AuthModal isOpen={showAuthModal} onClose={handleAuthClose} />
    </>
  );
}