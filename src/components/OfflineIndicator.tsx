import React from 'react';
import { WifiOff } from 'lucide-react';
import { useOnlineStatus } from '../hooks/useOnlineStatus';

export const OfflineIndicator: React.FC = () => {
  const isOnline = useOnlineStatus();

  if (isOnline) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-3 left-3 z-50 pixel-frame flex items-center gap-2 bg-[var(--t-elevated)] px-3 py-1.5 text-xs font-bold text-[var(--t-ink)]"
    >
      <WifiOff className="h-3.5 w-3.5 shrink-0 text-[var(--t-accent)]" aria-hidden="true" />
      <span>Offline Mode · Full Game Ready</span>
    </div>
  );
};
