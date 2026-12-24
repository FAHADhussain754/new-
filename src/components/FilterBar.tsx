import { RotateCcw, Search, SlidersHorizontal } from 'lucide-react';
import { CATEGORIES, CITIES } from '../data/products';
import type { FilterState, ProductCategory, SortOption } from '../types/marketplace';

interface FilterBarProps {
  filters: FilterState;
  resultCount: number;
  hasActiveFilters: boolean;
  onUpdate: <K extends keyof FilterState>(key: K, value: FilterState[K]) => void;
  onClear: () => void;
}

export default function FilterBar({
  filters,
  resultCount,
  hasActiveFilters,
  onUpdate,
  onClear,
}: FilterBarProps) {
  const categoryOptions: Array<ProductCategory | 'All'> = [
    'All',
    ...CATEGORIES.map((cat) => cat.id),
  ];

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5">
      <div className="flex flex-col gap-4">
        {/* Top row: Search + City + Price Range + Sort */}
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-12">
          {/* Title search */}
          <div className="relative lg:col-span-4">
            <label htmlFor="filter-search" className="sr-only">
              Search listings
            </label>
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <input
              id="filter-search"
              type="text"
              value={filters.searchQuery}
              onChange={(e) => onUpdate('searchQuery', e.target.value)}
              placeholder="Filter by title or keyword..."
              className="h-10 w-full rounded-lg border border-slate-200 bg-surface-canvas pl-9 pr-3 text-sm text-ink-primary placeholder:text-slate-400 transition-colors focus:border-navy-900 focus:bg-white focus:outline-none"
            />
          </div>

          {/* Min price */}
          <div className="lg:col-span-2">
            <label htmlFor="filter-min-price" className="sr-only">
              Minimum price in PKR
            </label>
            <input
              id="filter-min-price"
              type="number"
              min="0"
              step="500"
              inputMode="numeric"
              value={filters.minPrice}
              onChange={(e) => onUpdate('minPrice', e.target.value)}
              placeholder="Min PKR"
              className="h-10 w-full rounded-lg border border-slate-200 bg-surface-canvas px-3 text-sm text-ink-primary placeholder:text-slate-400 tabular-nums transition-colors focus:border-navy-900 focus:bg-white focus:outline-none"
            />
          </div>

          {/* Max price */}
          <div className="lg:col-span-2">
            <label htmlFor="filter-max-price" className="sr-only">
              Maximum price in PKR
            </label>
            <input
              id="filter-max-price"
              type="number"
              min="0"
              step="500"
              inputMode="numeric"
              value={filters.maxPrice}
              onChange={(e) => onUpdate('maxPrice', e.target.value)}
              placeholder="Max PKR"
              className="h-10 w-full rounded-lg border border-slate-200 bg-surface-canvas px-3 text-sm text-ink-primary placeholder:text-slate-400 tabular-nums transition-colors focus:border-navy-900 focus:bg-white focus:outline-none"
            />
          </div>

          {/* City select */}
          <div className="lg:col-span-2">
            <label htmlFor="filter-city" className="sr-only">
              Filter by city
            </label>
            <select
              id="filter-city"
              value={filters.city}
              onChange={(e) => onUpdate('city', e.target.value)}
              className="h-10 w-full cursor-pointer rounded-lg border border-slate-200 bg-surface-canvas px-3 text-sm text-ink-primary transition-colors focus:border-navy-900 focus:bg-white focus:outline-none"
            >
              <option value="All">All Cities</option>
              {CITIES.map((city) => (
                <option key={city} value={city}>
                  {city}
                </option>
              ))}
            </select>
          </div>

          {/* Sort select */}
          <div className="lg:col-span-2">
            <label htmlFor="filter-sort" className="sr-only">
              Sort listings
            </label>
            <select
              id="filter-sort"
              value={filters.sort}
              onChange={(e) => onUpdate('sort', e.target.value as SortOption)}
              className="h-10 w-full cursor-pointer rounded-lg border border-slate-200 bg-surface-canvas px-3 text-sm text-ink-primary transition-colors focus:border-navy-900 focus:bg-white focus:outline-none"
            >
              <option value="newest">Newest First</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>
        </div>

        {/* Bottom row: Interactive category segmented filter buttons + result count + clear */}
        <div className="flex flex-col gap-3 border-t border-slate-100 pt-3.5 md:flex-row md:items-center md:justify-between">
          <div
            className="flex flex-wrap items-center gap-1.5"
            role="group"
            aria-label="Filter by category"
          >
            {categoryOptions.map((cat) => {
              const active = filters.category === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => onUpdate('category', cat)}
                  className={`cursor-pointer rounded-lg px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-navy-900 text-white'
                      : 'bg-surface-muted text-slate-700 hover:bg-slate-200/80 hover:text-navy-900'
                  }`}
                >
                  {cat === 'All' ? 'All Listings' : cat}
                </button>
              );
            })}
          </div>

          <div className="flex items-center justify-between gap-4 md:justify-end">
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-muted tabular-nums whitespace-nowrap shrink-0">
              <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
              {resultCount} {resultCount === 1 ? 'item' : 'items'} found
            </span>

            {hasActiveFilters && (
              <button
                type="button"
                onClick={onClear}
                className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-semibold text-brand-orange-ink transition-colors hover:text-navy-900 whitespace-nowrap shrink-0"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                Clear filters
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
