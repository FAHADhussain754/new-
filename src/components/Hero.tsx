import { FormEvent } from 'react';
import { ArrowRight, Search } from 'lucide-react';
import { formatPKR } from '../data/products';
import type { Product } from '../types/marketplace';
import ProductVisual from './ProductVisual';

interface HeroProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  onSearchSubmit: () => void;
  onExploreClick: () => void;
  spotlightProducts: Product[];
  onSelectProduct: (product: Product) => void;
}

export default function Hero({
  searchQuery,
  onSearchChange,
  onSearchSubmit,
  onExploreClick,
  spotlightProducts,
  onSelectProduct,
}: HeroProps) {
  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    onSearchSubmit();
  };

  const leadItem = spotlightProducts[0];
  const secondaryItems = spotlightProducts.slice(1, 3);

  return (
    <section className="border-b border-slate-200/80 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left column: primary message + search */}
          <div className="flex flex-col justify-center lg:col-span-7">
            <p className="text-sm font-semibold tracking-wide text-brand-orange-ink">
              Buy Smart. Sell Tech. Stay Connected.
            </p>

            <h1 className="mt-3 max-w-xl font-display text-4xl font-bold leading-[1.08] tracking-tight text-navy-900 text-balance sm:text-5xl lg:text-[3.4rem]">
              Find Your Next Tech Upgrade.
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-ink-secondary sm:text-lg">
              Discover affordable laptops, computer parts and digital accessories from sellers across Pakistan.
            </p>

            {/* Primary search form */}
            <form
              onSubmit={handleSubmit}
              className="mt-8 flex flex-col gap-2.5 rounded-xl border border-slate-200 bg-surface-canvas p-2 shadow-xs sm:flex-row sm:items-center"
              role="search"
              aria-label="Search CampusTech listings"
            >
              <div className="relative flex flex-1 items-center">
                <Search
                  className="pointer-events-none absolute left-3.5 h-5 w-5 text-slate-400"
                  aria-hidden="true"
                />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => onSearchChange(e.target.value)}
                  placeholder="Search laptops, SSDs, keyboards, headphones..."
                  className="h-12 w-full rounded-lg bg-transparent pl-11 pr-3 text-sm text-ink-primary placeholder:text-slate-400 focus:outline-none sm:text-[15px]"
                />
              </div>
              <button
                type="submit"
                className="inline-flex h-12 cursor-pointer items-center justify-center rounded-lg bg-navy-900 px-6 text-sm font-semibold text-white transition-colors hover:bg-navy-800 focus-visible:outline-2 focus-visible:outline-offset-2 whitespace-nowrap shrink-0"
              >
                Search
              </button>
            </form>

            {/* Secondary CTA and city coverage text */}
            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
              <button
                type="button"
                onClick={onExploreClick}
                className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-brand-orange px-5 py-2.5 text-sm font-semibold text-navy-900 transition-colors hover:bg-brand-orange-hover focus-visible:outline-2 focus-visible:outline-offset-2 whitespace-nowrap shrink-0"
              >
                <span>Explore Marketplace</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <p className="text-sm text-ink-muted">
                Active listings in Mardan, Peshawar, Islamabad, Lahore, Karachi &amp; Rawalpindi
              </p>
            </div>
          </div>

          {/* Right column: curated navy showcase with real studio photography */}
          <div className="lg:col-span-5">
            <div className="flex h-full flex-col justify-between gap-3 rounded-2xl bg-navy-900 p-4 shadow-lg">
              {leadItem && (
                <button
                  type="button"
                  onClick={() => onSelectProduct(leadItem)}
                  className="group relative flex-1 cursor-pointer overflow-hidden rounded-xl bg-surface-muted text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-orange"
                >
                  <div className="aspect-[4/3] w-full lg:h-full lg:aspect-auto">
                    <ProductVisual
                      src={leadItem.images[0]}
                      visualKey={leadItem.visualKey}
                      alt={leadItem.title}
                      priority
                      className="transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy-950/90 via-navy-950/55 to-transparent p-4 pt-12">
                    <p className="text-xs font-medium text-amber-300">
                      {leadItem.condition} · {leadItem.location}
                    </p>
                    <div className="mt-0.5 flex items-baseline justify-between gap-3">
                      <span className="font-display text-base font-semibold text-white truncate">
                        {leadItem.title}
                      </span>
                      <span className="font-display text-sm font-bold text-white tabular-nums shrink-0">
                        {formatPKR(leadItem.price)}
                      </span>
                    </div>
                  </div>
                </button>
              )}

              <div className="grid grid-cols-2 gap-3">
                {secondaryItems.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onSelectProduct(item)}
                    className="group relative cursor-pointer overflow-hidden rounded-xl bg-surface-muted text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-orange"
                  >
                    <div className="aspect-[4/3] w-full">
                      <ProductVisual
                        src={item.images[0]}
                        visualKey={item.visualKey}
                        alt={item.title}
                        priority
                        className="transition-transform duration-300 group-hover:scale-[1.04]"
                      />
                    </div>
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy-950/90 via-navy-950/50 to-transparent p-2.5 pt-8">
                      <p className="truncate text-xs font-semibold text-white">{item.title}</p>
                      <p className="text-[11px] font-medium text-amber-300 tabular-nums">
                        {formatPKR(item.price)}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
