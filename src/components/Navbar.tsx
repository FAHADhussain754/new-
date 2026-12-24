import { useState } from 'react';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  onGoHome: () => void;
  onNavigateSection: (sectionId: string) => void;
  onOpenModal: (type: 'post' | 'signin') => void;
  isDetailView: boolean;
}

export function BrandMark({ light = false }: { light?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0">
      <span
        className={`inline-flex h-8 w-8 items-center justify-center rounded-lg ${
          light ? 'bg-brand-orange text-navy-900' : 'bg-navy-900 text-white'
        }`}
        aria-hidden="true"
      >
        <svg viewBox="0 0 24 24" className="h-4.5 w-4.5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="4" width="18" height="12" rx="2" />
          <path d="M2 20h20" />
          <path d="M9 10h6" className={light ? 'stroke-navy-900' : 'stroke-brand-orange'} />
        </svg>
      </span>
      <span
        className={`font-display text-lg font-bold tracking-tight ${
          light ? 'text-white' : 'text-navy-900'
        }`}
      >
        Campus<span className={light ? 'text-brand-orange' : 'text-brand-orange-ink'}>Tech</span>
      </span>
    </span>
  );
}

export default function Navbar({
  onGoHome,
  onNavigateSection,
  onOpenModal,
  isDetailView,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleHomeClick = () => {
    setMobileMenuOpen(false);
    onGoHome();
  };

  const handleSectionClick = (sectionId: string) => {
    setMobileMenuOpen(false);
    onNavigateSection(sectionId);
  };

  const handleModalClick = (type: 'post' | 'signin') => {
    setMobileMenuOpen(false);
    onOpenModal(type);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single-line brand mark */}
        <button
          type="button"
          onClick={handleHomeClick}
          className="cursor-pointer rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 whitespace-nowrap shrink-0"
          aria-label="CampusTech Home"
        >
          <BrandMark />
        </button>

        {/* Zone 2: Clean single-line navigation links */}
        <nav
          className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600"
          aria-label="Primary navigation"
        >
          <button
            type="button"
            onClick={handleHomeClick}
            className={`cursor-pointer border-b-2 py-1 transition-colors whitespace-nowrap shrink-0 ${
              !isDetailView
                ? 'border-brand-orange text-navy-900'
                : 'border-transparent hover:border-slate-300 hover:text-navy-900'
            }`}
          >
            Home
          </button>
          <button
            type="button"
            onClick={() => handleSectionClick('categories')}
            className="cursor-pointer border-b-2 border-transparent py-1 transition-colors hover:border-slate-300 hover:text-navy-900 whitespace-nowrap shrink-0"
          >
            Browse Categories
          </button>
          <button
            type="button"
            onClick={() => handleSectionClick('safety')}
            className="cursor-pointer border-b-2 border-transparent py-1 transition-colors hover:border-slate-300 hover:text-navy-900 whitespace-nowrap shrink-0"
          >
            Safety
          </button>
          <button
            type="button"
            onClick={() => handleModalClick('signin')}
            className="cursor-pointer border-b-2 border-transparent py-1 transition-colors hover:border-slate-300 hover:text-navy-900 whitespace-nowrap shrink-0"
          >
            Sign In
          </button>
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="hidden md:flex items-center shrink-0">
          <button
            type="button"
            onClick={() => handleModalClick('post')}
            className="cursor-pointer rounded-lg bg-brand-orange px-4 py-2 text-sm font-semibold text-navy-900 transition-colors hover:bg-brand-orange-hover focus-visible:outline-2 focus-visible:outline-offset-2 whitespace-nowrap shrink-0"
          >
            Post an Item
          </button>
        </div>

        {/* Mobile menu trigger */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-lg border border-slate-200 text-navy-900 transition-colors hover:bg-slate-50 md:hidden"
          aria-expanded={mobileMenuOpen}
          aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
        >
          {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile drawer */}
      {mobileMenuOpen && (
        <div className="border-t border-slate-200 bg-white md:hidden">
          <nav
            className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-4 sm:px-6"
            aria-label="Mobile navigation"
          >
            <button
              type="button"
              onClick={handleHomeClick}
              className="flex min-h-11 w-full cursor-pointer items-center rounded-lg px-3 text-left text-sm font-medium text-navy-900 transition-colors hover:bg-slate-50"
            >
              Home
            </button>
            <button
              type="button"
              onClick={() => handleSectionClick('categories')}
              className="flex min-h-11 w-full cursor-pointer items-center rounded-lg px-3 text-left text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50"
            >
              Browse Categories
            </button>
            <button
              type="button"
              onClick={() => handleSectionClick('safety')}
              className="flex min-h-11 w-full cursor-pointer items-center rounded-lg px-3 text-left text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50"
            >
              Safety
            </button>
            <button
              type="button"
              onClick={() => handleModalClick('signin')}
              className="flex min-h-11 w-full cursor-pointer items-center rounded-lg px-3 text-left text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50"
            >
              Sign In
            </button>
            <div className="mt-2 pt-3 border-t border-slate-100">
              <button
                type="button"
                onClick={() => handleModalClick('post')}
                className="flex min-h-11 w-full cursor-pointer items-center justify-center rounded-lg bg-brand-orange px-4 text-sm font-semibold text-navy-900 transition-colors hover:bg-brand-orange-hover"
              >
                Post an Item
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
