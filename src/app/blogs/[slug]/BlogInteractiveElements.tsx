'use client';

import React, { useEffect, useState } from 'react';
import { Check, ChevronDown, Link2, ListTree, Share2 } from 'lucide-react';

export interface TocHeading {
  id: string;
  text: string;
  level: number;
}

export function ReadingProgressBar() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const updateProgress = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setProgress(0);
        return;
      }
      const next = Math.min(100, Math.max(0, (scrollTop / docHeight) * 100));
      setProgress(next);
    };

    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateProgress);
      window.removeEventListener('resize', updateProgress);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 z-[60] h-[3px] bg-transparent pointer-events-none"
    >
      <div
        className="h-full bg-gradient-to-r from-[#166534] via-[#22c55e] to-[#f37924] transition-[width] duration-100 ease-out"
        style={{ width: `${progress}%` }}
      />
    </div>
  );
}

export function BlogShareActions({
  title,
  url,
  compact = false,
}: {
  title: string;
  url: string;
  compact?: boolean;
}) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    const targetUrl =
      typeof window !== 'undefined' ? window.location.href : url;
    try {
      await navigator.clipboard.writeText(targetUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback for older browsers
      const input = document.createElement('input');
      input.value = targetUrl;
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      document.body.removeChild(input);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    }
  };

  const encodedUrl = encodeURIComponent(url);
  const encodedTitle = encodeURIComponent(title);

  return (
    <div className="flex items-center gap-2 flex-wrap">
      {!compact && (
        <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-400 mr-1">
          <Share2 className="w-3.5 h-3.5 text-[#166534]" /> Share
        </span>
      )}
      <button
        type="button"
        onClick={handleCopy}
        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
          copied
            ? 'bg-[#166534] text-white border-[#166534]'
            : 'bg-white text-slate-700 border-slate-200 hover:border-[#166534]/50 hover:text-[#166534]'
        }`}
        aria-label="Copy article link"
      >
        {copied ? (
          <>
            <Check className="w-3.5 h-3.5" /> Copied
          </>
        ) : (
          <>
            <Link2 className="w-3.5 h-3.5" /> Copy Link
          </>
        )}
      </button>

      <a
        href={`https://wa.me/?text=${encodedTitle}%20${encodedUrl}`}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold bg-emerald-50 text-[#166534] border border-emerald-200/80 hover:bg-[#166534] hover:text-white transition-all"
        aria-label="Share on WhatsApp"
      >
        WhatsApp
      </a>

      <a
        href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold bg-slate-50 text-slate-700 border border-slate-200 hover:bg-slate-900 hover:text-white hover:border-slate-900 transition-all"
        aria-label="Share on LinkedIn"
      >
        LinkedIn
      </a>
    </div>
  );
}

export function BlogTableOfContents({
  headings,
  variant = 'desktop',
}: {
  headings: TocHeading[];
  variant?: 'desktop' | 'mobile';
}) {
  const [activeId, setActiveId] = useState<string>(headings[0]?.id || '');
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (!headings.length) return;

    const elements = headings
      .map((h) => document.getElementById(h.id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) =>
              a.boundingClientRect.top - b.boundingClientRect.top
          );
        if (visible.length > 0 && visible[0].target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: '-120px 0px -65% 0px',
        threshold: 0.05,
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [headings]);

  if (!headings || headings.length < 2) return null;

  const handleJump = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setActiveId(id);
      if (variant === 'mobile') setMobileOpen(false);
    }
  };

  if (variant === 'mobile') {
    return (
      <div className="lg:hidden bg-white border border-slate-200/90 rounded-2xl shadow-xs overflow-hidden">
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="w-full px-5 py-4 flex items-center justify-between gap-3 text-left cursor-pointer"
        >
          <span className="flex items-center gap-2.5 text-sm font-extrabold text-slate-900">
            <span className="w-8 h-8 rounded-xl bg-emerald-50 text-[#166534] flex items-center justify-center">
              <ListTree className="w-4 h-4" />
            </span>
            In This Article
            <span className="text-xs font-bold text-slate-400">
              ({headings.length} sections)
            </span>
          </span>
          <ChevronDown
            className={`w-4 h-4 text-[#166534] transition-transform duration-200 ${
              mobileOpen ? 'rotate-180' : ''
            }`}
          />
        </button>

        {mobileOpen && (
          <nav
            aria-label="Table of contents"
            className="px-5 pb-4 pt-1 border-t border-slate-100 max-h-72 overflow-y-auto"
          >
            <ul className="space-y-1.5">
              {headings.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      onClick={(e) => handleJump(e, item.id)}
                      className={`block py-1.5 px-3 rounded-lg text-xs font-semibold leading-snug transition-colors ${
                        item.level >= 3 ? 'pl-6' : ''
                      } ${
                        isActive
                          ? 'bg-emerald-50 text-[#166534] font-bold'
                          : 'text-slate-600 hover:text-[#166534] hover:bg-slate-50'
                      }`}
                    >
                      {item.text}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>
        )}
      </div>
    );
  }

  return (
    <div className="bg-white border border-slate-200/90 rounded-3xl p-6 shadow-xs">
      <div className="flex items-center gap-2.5 pb-4 mb-4 border-b border-slate-100">
        <div className="w-8 h-8 rounded-xl bg-emerald-50 text-[#166534] flex items-center justify-center shrink-0">
          <ListTree className="w-4 h-4" />
        </div>
        <div>
          <p className="text-[10px] font-extrabold uppercase tracking-widest text-[#f37924]">
            Quick Navigation
          </p>
          <h2 className="text-sm font-black text-slate-900 font-sans">
            In This Article
          </h2>
        </div>
      </div>

      <nav
        aria-label="Table of contents"
        className="max-h-[42vh] overflow-y-auto pr-1"
      >
        <ul className="space-y-1 border-l-2 border-slate-100">
          {headings.map((item) => {
            const isActive = activeId === item.id;
            return (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={(e) => handleJump(e, item.id)}
                  className={`block -ml-[2px] border-l-2 py-1.5 pr-2 text-xs leading-snug transition-all ${
                    item.level >= 3 ? 'pl-6' : 'pl-3.5'
                  } ${
                    isActive
                      ? 'border-[#166534] text-[#166534] font-bold bg-emerald-50/60 rounded-r-lg'
                      : 'border-transparent text-slate-600 font-medium hover:text-[#166534] hover:border-slate-300'
                  }`}
                >
                  {item.text}
                </a>
              </li>
            );
          })}
        </ul>
      </nav>
    </div>
  );
}
