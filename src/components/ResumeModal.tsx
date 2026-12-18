import { useEffect, useRef } from 'react';
import { Download, ExternalLink, X } from 'lucide-react';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const RESUME_URL = `${import.meta.env.BASE_URL}HARISH_H_Resume_Updated%20(2)%20(1).pdf`;

export default function ResumeModal({ isOpen, onClose }: ResumeModalProps) {
  const dialogRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (isOpen) document.body.style.overflow = 'hidden';
    else document.body.style.overflow = '';
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const dialog = dialogRef.current;
    dialog?.querySelector<HTMLElement>('[data-autofocus]')?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
        return;
      }

      if (event.key !== 'Tab' || !dialog) return;
      const focusable = Array.from(
        dialog.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), iframe, [tabindex]:not([tabindex="-1"])',
        ),
      ).filter((element) => element.getAttribute('aria-hidden') !== 'true');
      if (focusable.length === 0) {
        event.preventDefault();
        dialog.focus();
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && (document.activeElement === first || !dialog.contains(document.activeElement))) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && (document.activeElement === last || !dialog.contains(document.activeElement))) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      previousFocus?.focus();
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div id="resume-modal" className="fixed inset-0 z-[200] flex items-center justify-center bg-ink/85 p-2 backdrop-blur-md sm:p-5" onClick={onClose}>
      <section ref={dialogRef} tabIndex={-1} role="dialog" aria-modal="true" aria-labelledby="resume-dialog-title" className="flex h-[94vh] w-full max-w-6xl flex-col overflow-hidden rounded-2xl border border-white/15 bg-cream shadow-2xl outline-none" onClick={(event) => event.stopPropagation()}>
        <header className="flex items-center justify-between gap-3 border-b border-ink/10 px-4 py-3 sm:px-6">
          <div><h2 id="resume-dialog-title" className="font-display text-sm font-bold text-ink sm:text-base">Harish H. · Resume</h2><p className="mt-0.5 text-xs text-ink/55">PDF preview</p></div>
          <div className="flex items-center gap-2">
            <a href={RESUME_URL} download="HARISH_H_Resume_Updated.pdf" className="inline-flex items-center gap-2 rounded-full bg-deep px-3.5 py-2 text-xs font-bold text-white transition hover:bg-ink sm:text-sm"><Download className="h-4 w-4" /><span>Download</span></a>
            <a href={RESUME_URL} target="_blank" rel="noreferrer" aria-label="Open resume in a new tab" className="rounded-full p-2 text-ink/60 transition hover:bg-ink/10 hover:text-ink"><ExternalLink className="h-4 w-4" /></a>
            <button data-autofocus onClick={onClose} aria-label="Close resume" className="rounded-full p-2 text-ink/60 transition hover:bg-ink/10 hover:text-ink"><X className="h-4 w-4" /></button>
          </div>
        </header>
        <iframe title="Harish H. resume PDF" src={RESUME_URL} className="min-h-0 flex-1 bg-white" />
      </section>
    </div>
  );
}
