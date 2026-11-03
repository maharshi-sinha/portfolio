"use client";

import { useState } from "react";
import { ExternalLink, Copy, Check, Sparkles, X, Terminal } from "lucide-react";

interface ToastItem {
  id: number;
  title: string;
  message: string;
  time: string;
}

export function FlutterPackageCard() {
  const [copied, setCopied] = useState(false);
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const handleCopyCommand = (e: React.MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard.writeText("flutter pub add flutter_sonner_smooth");
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  const triggerToast = () => {
    const id = Date.now();
    const sampleMessages = [
      {
        title: "Event dispatched smoothly!",
        message: "flutter_sonner_smooth: buttery-smooth 60 FPS physics animation.",
      },
      {
        title: "Async action resolved",
        message: "Zero dependencies • Context-free toast dispatch from anywhere.",
      },
      {
        title: "Stack updated",
        message: "Stacked toast behavior inspired by Emil Kowalski's Sonner.",
      },
    ];
    const sample = sampleMessages[toasts.length % sampleMessages.length];
    const newToast: ToastItem = {
      id,
      title: sample.title,
      message: sample.message,
      time: "just now",
    };

    setToasts((prev) => [...prev.slice(-2), newToast]);

    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4500);
  };

  const dismissToast = (id: number) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  return (
    <>
      {/* Floating Live Toast Demonstration (Fixed Bottom-Right) */}
      <div className="fixed bottom-5 right-5 sm:bottom-7 sm:right-7 z-50 flex flex-col gap-2.5 max-w-sm w-[calc(100vw-2.5rem)] sm:w-80 pointer-events-none">
        {toasts.map((toast, index) => (
          <div
            key={toast.id}
            role="status"
            className="pointer-events-auto p-3.5 rounded-lg border border-ink-border dark:border-paper-dark-border bg-paper-card/95 dark:bg-[#18191C]/95 backdrop-blur-md shadow-2xl transition-all duration-300 animate-in fade-in slide-in-from-bottom-4 flex items-start gap-3"
            style={{
              transform: `scale(${1 - (toasts.length - 1 - index) * 0.05})`,
            }}
          >
            {/* Flutter Mini Icon */}
            <div className="w-7 h-7 rounded-md bg-[#02569B]/10 dark:bg-[#54C5F8]/15 flex items-center justify-center shrink-0 border border-[#02569B]/20 dark:border-[#54C5F8]/30 mt-0.5">
              <svg className="w-4 h-4" viewBox="0 0 166 202" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M100.9 0L0 100.9L31.2 132.1L163.3 0H100.9Z" fill="#54C5F8" />
                <path d="M100.5 98.7L44.8 154.4L76 185.6L107.2 154.4L162.9 98.7H100.5Z" fill="#29B6F6" />
                <path d="M162.9 98.7H100.5L76 123.2L107.2 154.4L162.9 98.7Z" fill="#01579B" />
                <path d="M76 185.6L107.2 154.4L138.4 185.6L107.2 216.8L76 185.6Z" fill="#02569B" />
              </svg>
            </div>

            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between gap-2">
                <h4 className="text-xs font-mono font-semibold text-ink-primary dark:text-ink-white truncate">
                  {toast.title}
                </h4>
                <button
                  onClick={() => dismissToast(toast.id)}
                  className="text-ink-muted hover:text-ink-primary dark:hover:text-ink-white transition-colors"
                  aria-label="Dismiss toast"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
              <p className="text-[11px] font-sans text-ink-secondary dark:text-ink-white-muted mt-0.5 leading-snug">
                {toast.message}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Flutter Package Showcase Card */}
      <div className="relative p-4 rounded-md border border-dashed border-ink-border dark:border-paper-dark-border bg-paper-subtle/30 dark:bg-paper-dark-subtle/20 space-y-3 transition-all duration-200 hover:border-[#02569B]/50 dark:hover:border-[#54C5F8]/50 group">
        {/* Top Header / Meta bar */}
        <div className="flex items-center justify-between text-xs font-mono pb-2 border-b border-ink-border/50 dark:border-paper-dark-border/50">
          <div className="flex items-center gap-1.5 text-ink-muted dark:text-ink-faint">
            <svg className="w-3.5 h-3.5" viewBox="0 0 166 202" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M100.9 0L0 100.9L31.2 132.1L163.3 0H100.9Z" fill="#54C5F8" />
              <path d="M100.5 98.7L44.8 154.4L76 185.6L107.2 154.4L162.9 98.7H100.5Z" fill="#29B6F6" />
              <path d="M162.9 98.7H100.5L76 123.2L107.2 154.4L162.9 98.7Z" fill="#01579B" />
              <path d="M76 185.6L107.2 154.4L138.4 185.6L107.2 216.8L76 185.6Z" fill="#02569B" />
            </svg>
            <span className="font-semibold uppercase tracking-wider text-ink-primary dark:text-ink-white">
              PUB.DEV RELEASE
            </span>
          </div>

          <span className="inline-flex items-center gap-1 text-[10px] font-mono font-medium px-1.5 py-0.5 rounded border border-[#02569B]/30 dark:border-[#54C5F8]/30 bg-[#02569B]/5 dark:bg-[#54C5F8]/10 text-[#02569B] dark:text-[#54C5F8]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#02569B] dark:bg-[#54C5F8] animate-pulse" />
            v0.1.0
          </span>
        </div>

        {/* Package Title + Description */}
        <div>
          <a
            href="https://pub.dev/packages/flutter_sonner_smooth"
            target="_blank"
            rel="noopener noreferrer"
            className="group/link inline-flex items-center gap-1.5 font-mono text-sm sm:text-base font-bold text-ink-primary dark:text-ink-white hover:text-[#02569B] dark:hover:text-[#54C5F8] transition-colors"
          >
            <span>flutter_sonner_smooth</span>
            <ExternalLink className="w-3.5 h-3.5 text-ink-muted group-hover/link:text-[#02569B] dark:group-hover/link:text-[#54C5F8] transition-colors shrink-0" />
          </a>

          <p className="mt-1 text-xs text-ink-secondary dark:text-ink-white-muted leading-relaxed">
            Sonner-inspired toast notification system for Flutter apps. Engineered with buttery-smooth physics animations, zero dependencies, and context-free dispatch.
          </p>
        </div>

        {/* Feature Pills */}
        <div className="flex items-center gap-1.5 flex-wrap pt-0.5">
          <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-paper-card dark:bg-paper-dark-elevated border border-ink-border/60 dark:border-paper-dark-border/60 text-ink-secondary dark:text-ink-white-muted">
            Physics Animations
          </span>
          <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-paper-card dark:bg-paper-dark-elevated border border-ink-border/60 dark:border-paper-dark-border/60 text-ink-secondary dark:text-ink-white-muted">
            Zero Dependencies
          </span>
          <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-paper-card dark:bg-paper-dark-elevated border border-ink-border/60 dark:border-paper-dark-border/60 text-ink-secondary dark:text-ink-white-muted">
            Context-Free
          </span>
        </div>

        {/* CLI Install Command Box */}
        <div className="p-2 rounded bg-paper-card dark:bg-paper-dark-elevated border border-ink-border/60 dark:border-paper-dark-border/60 font-mono text-xs flex items-center justify-between gap-2 shadow-xs">
          <div className="flex items-center gap-1.5 truncate text-[11px] text-ink-secondary dark:text-ink-white-muted select-all">
            <span className="text-[#02569B] dark:text-[#54C5F8] font-bold">$</span>
            <span className="truncate">flutter pub add flutter_sonner_smooth</span>
          </div>

          <button
            onClick={handleCopyCommand}
            type="button"
            className="p-1 rounded hover:bg-paper-subtle dark:hover:bg-paper-dark-subtle text-ink-muted hover:text-ink-primary dark:hover:text-ink-white transition-colors shrink-0"
            title="Copy command"
            aria-label="Copy install command"
          >
            {copied ? (
              <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
            ) : (
              <Copy className="w-3.5 h-3.5" />
            )}
          </button>
        </div>

        {/* Card Footer: Interactive Toast Trigger & pub.dev Link */}
        <div className="pt-2 border-t border-dashed border-ink-border/50 dark:border-paper-dark-border/50 flex items-center justify-between gap-2 text-xs font-mono">
          <button
            type="button"
            onClick={triggerToast}
            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded text-[11px] font-mono font-medium border border-[#02569B]/40 dark:border-[#54C5F8]/40 bg-[#02569B]/5 hover:bg-[#02569B]/10 dark:bg-[#54C5F8]/10 dark:hover:bg-[#54C5F8]/15 text-[#02569B] dark:text-[#54C5F8] transition-all shadow-2xs active:scale-95"
            title="Preview how flutter_sonner_smooth renders toasts"
          >
            <Sparkles className="w-3 h-3" />
            <span>Test Toast</span>
          </button>

          <a
            href="https://pub.dev/packages/flutter_sonner_smooth"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-[11px] font-mono text-ink-muted hover:text-[#02569B] dark:hover:text-[#54C5F8] transition-colors"
          >
            <span>pub.dev package</span>
            <ExternalLink className="w-3 h-3" />
          </a>
        </div>
      </div>
    </>
  );
}
