'use client';

export type ToastTone = 'success' | 'error' | 'info';

export function ToastViewport({ children }: { children: React.ReactNode }) {
  return (
    <div className="toast-viewport" aria-live="polite" aria-atomic="true">
      {children}
    </div>
  );
}

export function Toast({ message, tone = 'info' }: { message: string; tone?: ToastTone }) {
  return (
    <div
      className={`toast ${tone === 'success' ? 'toast--success' : tone === 'error' ? 'toast--error' : ''}`.trim()}
      role="status"
    >
      {message}
    </div>
  );
}
