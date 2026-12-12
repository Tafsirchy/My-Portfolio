'use client';
import { useEffect, useSyncExternalStore } from 'react';
import { createPortal } from 'react-dom';
import { Check } from 'lucide-react';

const emptySubscribe = () => () => {};
const useIsClient = () =>
  useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

const SuccessModal = ({ isOpen, onClose }) => {
  const isClient = useIsClient();

  useEffect(() => {
    if (!isOpen) return;

    document.body.style.overflow = 'hidden';
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen || !isClient) return null;

  return createPortal(
    <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-black/55 backdrop-blur-sm animate-fade-in">
      <div className="absolute inset-0" onClick={onClose} />
      
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="success-modal-title"
        className="relative w-full max-w-md bg-[#FAF9F6] dark:bg-[#181B24] rounded-2xl border border-[rgba(24,26,32,0.1)] dark:border-white/10 shadow-2xl p-6 sm:p-8 flex flex-col items-center text-center space-y-4 z-10 animate-slide-up"
      >
        
        {/* Success Icon */}
        <div className="w-14 h-14 rounded-full bg-emerald-100 dark:bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-500/30 flex items-center justify-center shadow-sm">
          <Check className="w-7 h-7 stroke-[2.5]" />
        </div>

        <div className="space-y-1.5">
          <h3 id="success-modal-title" className="text-xl font-bold text-[#181A20] dark:text-[#F3F4F6] tracking-tight">
            Message Sent Successfully
          </h3>
          <p className="text-sm text-[#5A606E] dark:text-[#9CA3AF] leading-relaxed max-w-xs">
            Thank you for reaching out. Your message has been sent directly to Tafsir. You will receive a response shortly.
          </p>
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Close confirmation dialog"
          className="w-full min-h-[44px] py-2.5 px-4 bg-[#4F46E5] hover:bg-[#4338CA] text-white text-sm font-bold rounded-xl transition-colors shadow-md shadow-[#4F46E5]/20"
        >
          Done
        </button>

      </div>
    </div>,
    document.body
  );
};

export default SuccessModal;
