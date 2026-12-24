import { useEffect } from 'react';
import { Flag, Info, Lock, Mail, PlusCircle, X } from 'lucide-react';
import type { DemoModalType } from '../types/marketplace';

interface DemoNoticeModalProps {
  type: DemoModalType;
  contextTitle?: string;
  onClose: () => void;
}

const MODAL_CONTENT: Record<
  Exclude<DemoModalType, null>,
  {
    title: string;
    subtitle: string;
    description: string;
    note: string;
    icon: typeof Info;
  }
> = {
  post: {
    title: 'Post an Item — Coming in Phase 2',
    subtitle: 'Listing submission preview',
    description:
      'In the next development phase, authenticated sellers will be able to upload product photos, choose a city and category, set PKR pricing, and manage listings from a personal My Items dashboard backed by Supabase.',
    note: 'No listing data is submitted or stored in this Phase 1 frontend preview.',
    icon: PlusCircle,
  },
  signin: {
    title: 'Sign In — Coming in Phase 2',
    subtitle: 'Account authentication preview',
    description:
      'Gmail authentication, seller profiles, and optional phone verification will be connected using Supabase in Phase 2 after you review and approve the Home and Item Details experience.',
    note: 'You can freely browse, search, filter, and inspect listings without signing in.',
    icon: Lock,
  },
  report: {
    title: 'Report Ad — Demonstration Mode',
    subtitle: 'Listing moderation preview',
    description:
      'In production, submitting a report will flag this ad in the admin review queue for suspicious pricing, misleading descriptions, or unsafe seller behavior.',
    note: 'No report has been sent. Report submission and admin review management are scheduled for a later phase.',
    icon: Flag,
  },
  about: {
    title: 'About CampusTech',
    subtitle: 'Buy Smart. Sell Tech. Stay Connected.',
    description:
      'CampusTech is a focused marketplace built for students, developers, gamers, and everyday buyers across Pakistan looking for honest deals on used laptops, PC parts, and digital accessories. Unlike broad classifieds sites, every layout, filter, and safety prompt is tailored to electronics.',
    note: 'Cities currently represented in the sample catalog include Mardan, Peshawar, Islamabad, Lahore, Karachi, and Rawalpindi.',
    icon: Info,
  },
  contact: {
    title: 'Contact CampusTech',
    subtitle: 'Support & feedback (demo)',
    description:
      'For this Phase 1 preview, support forms and live email routing are disabled. Once the backend phase is approved, buyers and sellers will be able to reach support directly from the marketplace.',
    note: 'Sample placeholder email: support@campustech.example (demonstration only).',
    icon: Mail,
  },
};

export default function DemoNoticeModal({
  type,
  contextTitle,
  onClose,
}: DemoNoticeModalProps) {
  useEffect(() => {
    if (!type) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [type, onClose]);

  if (!type) return null;

  const content = MODAL_CONTENT[type];
  const Icon = content.icon;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-navy-950/60 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="demo-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-xl sm:p-7"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg text-slate-500 transition-colors hover:bg-slate-100 hover:text-navy-900"
          aria-label="Close dialog"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy-900 text-brand-orange">
          <Icon className="h-5 w-5" strokeWidth={1.9} />
        </div>

        <p className="mt-4 text-xs font-semibold text-brand-orange-ink">
          {content.subtitle}
        </p>
        <h2
          id="demo-modal-title"
          className="mt-1 font-display text-xl font-bold tracking-tight text-navy-900"
        >
          {content.title}
        </h2>

        {contextTitle && type === 'report' && (
          <p className="mt-2 text-sm font-medium text-navy-800">
            Selected item: {contextTitle}
          </p>
        )}

        <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
          {content.description}
        </p>

        <div className="mt-4 rounded-xl border border-slate-200 bg-surface-canvas p-3.5 text-xs leading-relaxed text-ink-muted">
          {content.note}
        </div>

        <div className="mt-6 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="cursor-pointer rounded-lg bg-navy-900 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-navy-800"
          >
            Got it
          </button>
        </div>
      </div>
    </div>
  );
}
