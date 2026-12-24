import { CATEGORIES } from '../data/products';
import type { DemoModalType, ProductCategory } from '../types/marketplace';
import { BrandMark } from './Navbar';

interface FooterProps {
  onGoHome: () => void;
  onSelectCategory: (category: ProductCategory) => void;
  onNavigateSection: (sectionId: string) => void;
  onOpenModal: (type: Exclude<DemoModalType, null>) => void;
}

export default function Footer({
  onGoHome,
  onSelectCategory,
  onNavigateSection,
  onOpenModal,
}: FooterProps) {
  return (
    <footer className="border-t border-slate-200/80 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-10 md:grid-cols-12">
          {/* Brand column */}
          <div className="md:col-span-5">
            <button
              type="button"
              onClick={onGoHome}
              className="cursor-pointer rounded-md focus-visible:outline-2 focus-visible:outline-offset-4"
              aria-label="CampusTech Home"
            >
              <BrandMark />
            </button>
            <p className="mt-3 text-sm font-medium text-brand-orange-ink">
              Buy Smart. Sell Tech. Stay Connected.
            </p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-ink-secondary">
              A focused marketplace for students, developers, gamers, and tech buyers across Pakistan to discover reliable used computers and digital accessories.
            </p>
          </div>

          {/* Browse Categories */}
          <div className="md:col-span-3">
            <h3 className="font-display text-sm font-semibold text-navy-900">
              Browse Categories
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-ink-secondary">
              {CATEGORIES.map((category) => (
                <li key={category.id}>
                  <button
                    type="button"
                    onClick={() => onSelectCategory(category.id)}
                    className="cursor-pointer transition-colors hover:text-navy-900 hover:underline underline-offset-4"
                  >
                    {category.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Marketplace links */}
          <div className="md:col-span-2">
            <h3 className="font-display text-sm font-semibold text-navy-900">
              Marketplace
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-ink-secondary">
              <li>
                <button
                  type="button"
                  onClick={() => onOpenModal('about')}
                  className="cursor-pointer transition-colors hover:text-navy-900 hover:underline underline-offset-4"
                >
                  About CampusTech
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateSection('how-it-works')}
                  className="cursor-pointer transition-colors hover:text-navy-900 hover:underline underline-offset-4"
                >
                  How It Works
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateSection('safety')}
                  className="cursor-pointer transition-colors hover:text-navy-900 hover:underline underline-offset-4"
                >
                  Safety Guidelines
                </button>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="md:col-span-2">
            <h3 className="font-display text-sm font-semibold text-navy-900">
              Support
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-ink-secondary">
              <li>
                <button
                  type="button"
                  onClick={() => onOpenModal('contact')}
                  className="cursor-pointer transition-colors hover:text-navy-900 hover:underline underline-offset-4"
                >
                  Contact Us
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenModal('post')}
                  className="cursor-pointer transition-colors hover:text-navy-900 hover:underline underline-offset-4"
                >
                  Post an Item
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenModal('signin')}
                  className="cursor-pointer transition-colors hover:text-navy-900 hover:underline underline-offset-4"
                >
                  Sign In
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-slate-100 pt-6 text-xs text-ink-muted sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {new Date().getFullYear()} CampusTech Pakistan. All rights reserved.</p>
          <p>Phase 1 Preview — Sample listing data for demonstration only.</p>
        </div>
      </div>
    </footer>
  );
}
