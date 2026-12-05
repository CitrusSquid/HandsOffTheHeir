import React, { useState } from 'react';
import { Download } from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';

export const PWAInstallButton: React.FC = () => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);

  if (isInstalled) {
    return null;
  }

  if (isInstallable) {
    return (
      <button
        type="button"
        onClick={() => void install()}
        className="pixel-btn inline-flex min-h-[40px] items-center gap-2 bg-[var(--t-accent)] px-4 py-1.5 text-xs font-bold text-[var(--t-accent-ink)] hover:bg-[var(--t-accent-hover)] whitespace-nowrap shrink-0"
      >
        <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
        Install App
      </button>
    );
  }

  if (isIOS) {
    return (
      <>
        <button
          type="button"
          onClick={() => setShowIOSGuide(true)}
          className="pixel-btn inline-flex min-h-[40px] items-center gap-2 bg-[var(--t-secondary)] px-4 py-1.5 text-xs font-bold text-[var(--t-ink)] hover:bg-[var(--t-secondary-hover)] whitespace-nowrap shrink-0"
        >
          <Download className="h-4 w-4 shrink-0 text-[var(--t-accent)]" aria-hidden="true" />
          Install on iOS
        </button>

        {showIOSGuide && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-[var(--t-overlay)] p-4">
            <div className="pixel-frame w-full max-w-sm bg-[var(--t-card)] p-6">
              <h3 className="font-[family-name:var(--font-pixel)] text-base text-[var(--t-ink)]">
                Install on iPhone or iPad
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[var(--t-muted)]">
                1. Tap the <strong className="text-[var(--t-ink)]">Share</strong> button in Safari.
                <br />
                2. Scroll down and choose <strong className="text-[var(--t-ink)]">Add to Home Screen</strong>.
                <br />
                3. Launch Hands off the Heir anytime, even completely offline.
              </p>
              <button
                type="button"
                onClick={() => setShowIOSGuide(false)}
                className="pixel-btn mt-5 w-full min-h-[44px] bg-[var(--t-accent)] px-4 py-2 text-sm font-bold text-[var(--t-accent-ink)]"
              >
                Close
              </button>
            </div>
          </div>
        )}
      </>
    );
  }

  return null;
};
