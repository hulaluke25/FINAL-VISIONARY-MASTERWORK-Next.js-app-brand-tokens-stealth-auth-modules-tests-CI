'use client';

import { useState } from 'react';
import { AppFrame } from './AppFrame';
import { ExecutiveDashboard } from '@/components/modules/executive/ExecutiveDashboard';
import { QuantumOverview } from '@/components/modules/quantum/QuantumOverview';
import { OnlyFansOverview } from '@/components/modules/onlyfans/OnlyFansOverview';
import { CryptoOverview } from '@/components/modules/crypto/CryptoOverview';
import { EcommerceOverview } from '@/components/modules/ecommerce/EcommerceOverview';
import { ObservabilityOverview } from '@/components/modules/observability/ObservabilityOverview';
import { InfrastructureOverview } from '@/components/modules/infrastructure/InfrastructureOverview';
import { ComplianceOverview } from '@/components/modules/compliance/ComplianceOverview';
import { SettingsOverview } from '@/components/modules/settings/SettingsOverview';
import { CommandGlobal } from '@/components/modules/command/CommandGlobal';

export function CommandCenter() {
  const [currentModule, setCurrentModule] = useState('executive');

  return (
    <AppFrame currentModule={currentModule} onModuleChange={setCurrentModule}>
      {currentModule === 'executive' && <ExecutiveDashboard />}
      {currentModule === 'quantum' && <QuantumOverview />}
      {currentModule === 'onlyfans' && <OnlyFansOverview />}
      {currentModule === 'crypto' && <CryptoOverview />}
      {currentModule === 'ecommerce' && <EcommerceOverview />}
      {currentModule === 'observability' && <ObservabilityOverview />}
      {currentModule === 'infrastructure' && <InfrastructureOverview />}
      {currentModule === 'compliance' && <ComplianceOverview />}
      {currentModule === 'settings' && <SettingsOverview />}
      {currentModule === 'command' && <CommandGlobal />}
    </AppFrame>
  );
}