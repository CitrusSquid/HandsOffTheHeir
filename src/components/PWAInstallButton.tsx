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
        className="pixel-btn inline-flex min-h-[40px] items-center gap-2 bg-[#F3CF7A] px-4 py-1.5 text-xs font-bold text-[#1A0F18] hover:bg-[#F7DC94] whitespace-nowrap shrink-0"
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
          className="pixel-btn inline-flex min-h-[40px] items-center gap-2 bg-[#4A253C] px-4 py-1.5 text-xs font-bold text-[#FAF0E6] hover:bg-[#5C2F4B] whitespace-nowrap shrink-0"
        >
          <Download className="h-4 w-4 shrink-0 text-[#F3CF7A]" aria-hidden="true" />
          Install on iOS
        </button>

        {showIOSGuide && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0D070C]/80 p-4">
            <div className="pixel-frame w-full max-w-sm bg-[#261724] p-6">
              <h3 className="font-[family-name:var(--font-pixel)] text-base text-[#FAF0E6]">
                Install on iPhone or iPad
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#CFAFB9]">
                1. Tap the <strong className="text-[#FAF0E6]">Share</strong> button in Safari.
                <br />
                2. Scroll down and choose <strong className="text-[#FAF0E6]">Add to Home Screen</strong>.
                <br />
                3. Launch Hands off the Heir anytime, even completely offline.
              </p>
              <button
                type="button"
                onClick={() => setShowIOSGuide(false)}
                className="pixel-btn mt-5 w-full min-h-[44px] bg-[#F3CF7A] px-4 py-2 text-sm font-bold text-[#1A0F18]"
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
