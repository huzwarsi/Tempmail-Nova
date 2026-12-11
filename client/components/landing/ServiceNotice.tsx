'use client';

import { useState } from 'react';
import { AlertTriangle, X } from 'lucide-react';

export default function ServiceNotice() {
  const [dismissed, setDismissed] = useState(false);

  if (dismissed) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="nova-container pt-4"
    >
      <div className="flex items-start justify-between gap-3 rounded-xl border border-amber-300 bg-amber-50 px-4 py-3 text-sm text-amber-950 dark:border-amber-500/40 dark:bg-amber-950/40 dark:text-amber-100">
        <div className="flex items-start gap-2.5">
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" aria-hidden="true" />
          <p className="leading-relaxed">
            <strong>Service Notice:</strong> We are currently facing a temporary hosting issue. Our team is actively working to resolve it. Thank you for your patience and support.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setDismissed(true)}
          aria-label="Dismiss service notice"
          className="shrink-0 rounded-lg p-1 text-amber-800 hover:bg-amber-200/60 dark:text-amber-200 dark:hover:bg-amber-800/40"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
