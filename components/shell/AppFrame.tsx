'use client';

import { Sidebar } from './Sidebar';
import { TopBar } from './TopBar';

interface AppFrameProps {
  children: React.ReactNode;
  currentModule: string;
  onModuleChange: (module: string) => void;
}

export function AppFrame({ children, currentModule, onModuleChange }: AppFrameProps) {
  return (
    <div className="min-h-screen bg-bg-space flex">
      <Sidebar currentModule={currentModule} onModuleChange={onModuleChange} />
      <div className="flex-1 flex flex-col">
        <TopBar currentModule={currentModule} />
        <main className="flex-1 p-6">
          {children}
        </main>
      </div>
    </div>
  );
}