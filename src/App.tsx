import { useEffect, useMemo, useState } from 'react';
import { PackageSearch, RotateCcw } from 'lucide-react';
import CategoryCard from './components/CategoryCard';
import DemoNoticeModal from './components/DemoNoticeModal';
import FilterBar from './components/FilterBar';
import Footer from './components/Footer';
import Hero from './components/Hero';
import HowItWorks from './components/HowItWorks';
import ItemDetailsPage from './components/ItemDetailsPage';
import Navbar from './components/Navbar';
import ProductCard from './components/ProductCard';
import SafetySection from './components/SafetySection';
import {
  ALL_PRODUCTS,
  CATEGORIES,
  FEATURED_PRODUCTS,
  LATEST_PRODUCTS,
  getCategoryCount,
} from './data/products';
import type {
  DemoModalType,
  FilterState,
  Product,
  ProductCategory,
} from './types/marketplace';

const DEFAULT_FILTERS: FilterState = {
  searchQuery: '',
  category: 'All',
  minPrice: '',
  maxPrice: '',
  city: 'All',
  sort: 'newest',
};

function readProductIdFromHash(): string | null {
  if (typeof window === 'undefined') return null;
  const match = window.location.hash.match(/^#item=([\w-]+)$/);
  return match ? match[1] : null;
}

export default function App() {
  const [selectedProductId, setSelectedProductId] = useState<string | null>(() =>
    readProductIdFromHash()
  );
  const [filters, setFilters] = useState<FilterState>(DEFAULT_FILTERS);
  const [modalType, setModalType] = useState<DemoModalType>(null);
  const [modalContextTitle, setModalContextTitle] = useState<string | undefined>(undefined);

  // Keep browser Back/Forward buttons synced with item detail view
  useEffect(() => {
    const handleHashChange = () => {
      setSelectedProductId(readProductIdFromHash());
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const selectedProduct = useMemo(
    () => ALL_PRODUCTS.find((item) => item.id === selectedProductId) ?? null,
    [selectedProductId]
  );

  const hasActiveFilters =
    filters.searchQuery.trim() !== '' ||
    filters.category !== 'All' ||
    filters.minPrice.trim() !== '' ||
    filters.maxPrice.trim() !== '' ||
    filters.city !== 'All' ||
    filters.sort !== 'newest';

  const filteredProducts = useMemo(() => {
    const query = filters.searchQuery.trim().toLowerCase();
    const minVal = filters.minPrice.trim() !== '' ? Number(filters.minPrice) : null;
    const maxVal = filters.maxPrice.trim() !== '' ? Number(filters.maxPrice) : null;

    const matched = ALL_PRODUCTS.filter((product) => {
      if (query) {
        const matchesText =
          product.title.toLowerCase().includes(query) ||
          product.category.toLowerCase().includes(query) ||
          product.location.toLowerCase().includes(query) ||
          product.description.toLowerCase().includes(query);
        if (!matchesText) return false;
      }

      if (filters.category !== 'All' && product.category !== filters.category) {
        return false;
      }

      if (filters.city !== 'All' && product.location !== filters.city) {
        return false;
      }

      if (minVal !== null && !Number.isNaN(minVal) && product.price < minVal) {
        return false;
      }

      if (maxVal !== null && !Number.isNaN(maxVal) && product.price > maxVal) {
        return false;
      }

      return true;
    });

    if (filters.sort === 'price-asc') {
      return [...matched].sort((a, b) => a.price - b.price);
    }
    if (filters.sort === 'price-desc') {
      return [...matched].sort((a, b) => b.price - a.price);
    }
    return [...matched].sort((a, b) => b.datePosted.localeCompare(a.datePosted));
  }, [filters]);

  const relatedProducts = useMemo(() => {
    if (!selectedProduct) return [];
    const sameCategory = ALL_PRODUCTS.filter(
      (item) => item.id !== selectedProduct.id && item.category === selectedProduct.category
    );
    const others = ALL_PRODUCTS.filter(
      (item) => item.id !== selectedProduct.id && item.category !== selectedProduct.category
    );
    return [...sameCategory, ...others].slice(0, 3);
  }, [selectedProduct]);

  const updateFilter = <K extends keyof FilterState>(key: K, value: FilterState[K]) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const clearFilters = () => {
    setFilters(DEFAULT_FILTERS);
  };

  const scrollToElement = (elementId: string) => {
    window.requestAnimationFrame(() => {
      const target = document.getElementById(elementId);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  };

  const openProductDetails = (product: Product) => {
    setSelectedProductId(product.id);
    window.location.hash = `item=${product.id}`;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const goHome = () => {
    setSelectedProductId(null);
    if (window.location.hash) {
      window.history.pushState('', document.title, window.location.pathname + window.location.search);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateToSection = (sectionId: string) => {
    if (selectedProduct) {
      setSelectedProductId(null);
      if (window.location.hash) {
        window.history.pushState('', document.title, window.location.pathname + window.location.search);
      }
      window.setTimeout(() => scrollToElement(sectionId), 60);
    } else {
      scrollToElement(sectionId);
    }
  };

  const handleCategorySelect = (category: ProductCategory) => {
    const nextCategory = filters.category === category && !selectedProduct ? 'All' : category;
    setFilters((prev) => ({ ...prev, category: nextCategory }));
    if (selectedProduct) {
      setSelectedProductId(null);
      if (window.location.hash) {
        window.history.pushState('', document.title, window.location.pathname + window.location.search);
      }
      window.setTimeout(() => scrollToElement('marketplace'), 60);
    } else {
      scrollToElement('marketplace');
    }
  };

  const handleHeroSearchSubmit = () => {
    scrollToElement('marketplace');
  };

  const openModal = (type: Exclude<DemoModalType, null>, title?: string) => {
    setModalContextTitle(title);
    setModalType(type);
  };

  const spotlightProducts = useMemo(
    () => [FEATURED_PRODUCTS[0], FEATURED_PRODUCTS[3], FEATURED_PRODUCTS[5]],
    []
  );

  return (
    <div className="flex min-h-screen flex-col bg-surface-canvas text-ink-primary">
      <Navbar
        onGoHome={goHome}
        onNavigateSection={navigateToSection}
        onOpenModal={(type) => openModal(type)}
        isDetailView={Boolean(selectedProduct)}
      />

      <main className="flex-1">
        {selectedProduct ? (
          <ItemDetailsPage
            product={selectedProduct}
            relatedProducts={relatedProducts}
            onBack={goHome}
            onSelectCategory={handleCategorySelect}
            onSelectProduct={openProductDetails}
            onReportAd={(title) => openModal('report', title)}
          />
        ) : (
          <>
            <Hero
              searchQuery={filters.searchQuery}
              onSearchChange={(value) => updateFilter('searchQuery', value)}
              onSearchSubmit={handleHeroSearchSubmit}
              onExploreClick={() => scrollToElement('marketplace')}
              spotlightProducts={spotlightProducts}
              onSelectProduct={openProductDetails}
            />

            {/* Browse Categories */}
            <section id="categories" className="mx-auto max-w-6xl px-4 pt-14 pb-6 sm:px-6 lg:px-8">
              <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <h2 className="font-display text-2xl font-bold tracking-tight text-navy-900 sm:text-3xl">
                    Browse Categories
                  </h2>
                  <p className="mt-1 text-sm text-ink-secondary">
                    Jump straight to the hardware you need.
                  </p>
                </div>
                {filters.category !== 'All' && (
                  <button
                    type="button"
                    onClick={() => updateFilter('category', 'All')}
                    className="cursor-pointer self-start text-sm font-semibold text-brand-orange-ink transition-colors hover:text-navy-900 sm:self-auto"
                  >
                    Show all categories
                  </button>
                )}
              </div>

              <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
                {CATEGORIES.map((category) => (
                  <CategoryCard
                    key={category.id}
                    category={category}
                    count={getCategoryCount(category.id)}
                    isActive={filters.category === category.id}
                    onSelect={handleCategorySelect}
                  />
                ))}
              </div>
            </section>

            {/* Search & Filtering + Listings */}
            <section id="marketplace" className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
              <FilterBar
                filters={filters}
                resultCount={filteredProducts.length}
                hasActiveFilters={hasActiveFilters}
                onUpdate={updateFilter}
                onClear={clearFilters}
              />

              {hasActiveFilters ? (
                <div className="mt-10">
                  <div className="flex flex-wrap items-baseline justify-between gap-3">
                    <h2 className="font-display text-2xl font-bold tracking-tight text-navy-900">
                      Matching Listings
                    </h2>
                    <p className="text-sm text-ink-muted tabular-nums">
                      Showing {filteredProducts.length} of {ALL_PRODUCTS.length} sample items
                    </p>
                  </div>

                  {filteredProducts.length > 0 ? (
                    <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                      {filteredProducts.map((product) => (
                        <ProductCard
                          key={product.id}
                          product={product}
                          onSelect={openProductDetails}
                        />
                      ))}
                    </div>
                  ) : (
                    <div className="mt-6 flex flex-col items-center justify-center rounded-2xl border border-slate-200 bg-white px-6 py-16 text-center">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-surface-muted text-slate-500">
                        <PackageSearch className="h-6 w-6" strokeWidth={1.7} />
                      </div>
                      <h3 className="mt-4 font-display text-lg font-bold text-navy-900">
                        No listings match your filters
                      </h3>
                      <p className="mt-1.5 max-w-md text-sm text-ink-secondary">
                        Try broadening your search keyword, widening your PKR price range, or switching to another city.
                      </p>
                      <button
                        type="button"
                        onClick={clearFilters}
                        className="mt-5 inline-flex cursor-pointer items-center gap-2 rounded-lg bg-navy-900 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-navy-800"
                      >
                        <RotateCcw className="h-4 w-4" aria-hidden="true" />
                        <span>Clear all filters</span>
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <>
                  {/* Featured Listings */}
                  <div className="mt-12">
                    <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
                      <div>
                        <h2 className="font-display text-2xl font-bold tracking-tight text-navy-900 sm:text-3xl">
                          Featured Listings
                        </h2>
                        <p className="mt-1 text-sm text-ink-secondary">
                          Popular used laptops, storage, and peripherals ready for inspection.
                        </p>
                      </div>
                      <span className="text-xs font-medium text-ink-muted tabular-nums">
                        {FEATURED_PRODUCTS.length} featured items
                      </span>
                    </div>

                    <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                      {FEATURED_PRODUCTS.map((product) => (
                        <ProductCard
                          key={product.id}
                          product={product}
                          onSelect={openProductDetails}
                        />
                      ))}
                    </div>
                  </div>

                  {/* Latest Listings */}
                  <div className="mt-16 border-t border-slate-200/80 pt-12">
                    <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
                      <div>
                        <h2 className="font-display text-2xl font-bold tracking-tight text-navy-900 sm:text-3xl">
                          Latest Listings
                        </h2>
                        <p className="mt-1 text-sm text-ink-secondary">
                          Recently added PC parts, upgrades, and everyday accessories across Pakistan.
                        </p>
                      </div>
                      <span className="text-xs font-medium text-ink-muted tabular-nums">
                        {LATEST_PRODUCTS.length} recent items
                      </span>
                    </div>

                    <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                      {LATEST_PRODUCTS.map((product) => (
                        <ProductCard
                          key={product.id}
                          product={product}
                          onSelect={openProductDetails}
                        />
                      ))}
                    </div>
                  </div>
                </>
              )}
            </section>

            <HowItWorks />
            <SafetySection />
          </>
        )}
      </main>

      <Footer
        onGoHome={goHome}
        onSelectCategory={handleCategorySelect}
        onNavigateSection={navigateToSection}
        onOpenModal={(type) => openModal(type)}
      />

      <DemoNoticeModal
        type={modalType}
        contextTitle={modalContextTitle}
        onClose={() => setModalType(null)}
      />
    </div>
  );
}
