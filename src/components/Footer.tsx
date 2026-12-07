import React, { useEffect, useRef, useState } from 'react';
import { Mail, Share2 } from 'lucide-react';
import { trackEvent } from '../utils/analytics';
import { useProgressStore } from '../store/useProgressStore';

const CONTACT_MAILTO =
  'mailto:ayazashy@gmail.com?subject=' +
  encodeURIComponent('ملاحظات حول منصة OR 122 — مقدمة في بحوث العمليات');

interface FooterProps {
  onStartPractice: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onStartPractice }) => {
  const { state } = useProgressStore();
  const isAr = state.settings.lang === 'ar';
  const [copied, setCopied] = useState(false);
  const resetTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (resetTimerRef.current !== null) {
        window.clearTimeout(resetTimerRef.current);
      }
    };
  }, []);

  const markCopied = () => {
    setCopied(true);
    if (resetTimerRef.current !== null) {
      window.clearTimeout(resetTimerRef.current);
    }
    resetTimerRef.current = window.setTimeout(() => {
      setCopied(false);
      resetTimerRef.current = null;
    }, 2500);
  };

  const handleShare = async () => {
    const url = window.location.origin + window.location.pathname;
    const shareData = {
      title: 'مقدمة في بحوث العمليات | OR 122',
      text: 'منصة دراسة وتدريب تفاعلية لمقرر OR 122 بنظام البلوكات غير التراكمي ومحاكاة أسئلة الاختبارات السابقة.',
      url,
    };

    if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
      try {
        await navigator.share(shareData);
        trackEvent('platform_shared', { method: 'web_share' });
        return;
      } catch (err) {
        if (err instanceof DOMException && err.name === 'AbortError') {
          return;
        }
      }
    }

    if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
      try {
        await navigator.clipboard.writeText(url);
        markCopied();
        trackEvent('platform_shared', { method: 'clipboard' });
      } catch {
        // Ignore clipboard restrictions silently
      }
    }
  };

  return (
    <footer className="border-t border-slate-200 bg-white/90 pt-5 pb-24 text-xs text-slate-600 dark:border-slate-800 dark:bg-slate-900/90 dark:text-slate-300 md:py-5">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:flex-wrap sm:px-5">
        {/* Brand */}
        <div className="flex items-center gap-2 font-bold text-slate-900 dark:text-white">
          <span
            className="h-2.5 w-2.5 shrink-0 rounded-full bg-indigo-700 ring-4 ring-indigo-600/20"
            aria-hidden="true"
          />
          <span>
            {isAr ? 'بحوث العمليات | ' : 'Operations Research | '}
            <span dir="ltr" className="math-ltr">
              OR 122
            </span>
          </span>
        </div>

        {/* Yazan Credit + Domain + Share + Contact */}
        <div className="flex flex-wrap items-center justify-center gap-2.5">
          <span className="font-semibold text-slate-700 dark:text-slate-200">
            {isAr ? 'تطوير وتشغيل: يزن آشي' : 'Built & maintained by Yazan Ashy'}
          </span>

          <a
            href="https://yazan01.sa"
            target="_blank"
            rel="noopener noreferrer"
            dir="ltr"
            className="math-ltr rounded-full border border-indigo-200 bg-indigo-50 px-2.5 py-1 font-mono font-bold text-indigo-800 transition hover:bg-indigo-100 dark:border-indigo-800 dark:bg-indigo-950/60 dark:text-indigo-300"
          >
            yazan01.sa
          </a>

          <button
            type="button"
            onClick={handleShare}
            className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-3 py-1 font-semibold text-slate-700 transition hover:border-indigo-500 hover:bg-white dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
          >
            <Share2 className="h-3.5 w-3.5 text-indigo-700 dark:text-indigo-400" />
            <span>
              {copied
                ? isAr
                  ? 'تم نسخ الرابط'
                  : 'Link copied'
                : isAr
                  ? 'مشاركة المنصة'
                  : 'Share'}
            </span>
          </button>

          <a
            href={CONTACT_MAILTO}
            title="ayazashy@gmail.com"
            aria-label={
              isAr
                ? 'للتواصل والملاحظات عبر البريد ayazashy@gmail.com'
                : 'Contact & feedback via email ayazashy@gmail.com'
            }
            onClick={() => trackEvent('footer_contact_clicked')}
            className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-3 py-1 font-semibold text-slate-700 transition hover:border-indigo-500 hover:bg-white dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
          >
            <Mail className="h-3.5 w-3.5 text-indigo-700 dark:text-indigo-400" />
            <span>{isAr ? 'للتواصل والملاحظات' : 'Contact & Feedback'}</span>
          </a>
        </div>

        {/* Quick link & Copyright */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onStartPractice}
            className="font-semibold text-indigo-800 hover:underline dark:text-indigo-400"
          >
            {isAr ? 'بنك الأسئلة' : 'Question Bank'}
          </button>
          <span dir="ltr" className="font-mono text-slate-500 dark:text-slate-400">
            © 2026
          </span>
        </div>
      </div>
    </footer>
  );
};
