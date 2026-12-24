import { useState } from 'react';
import {
  ArrowLeft,
  Calendar,
  Check,
  Copy,
  Flag,
  MapPin,
  MessageCircle,
  ShieldAlert,
  ShieldCheck,
  Tag,
} from 'lucide-react';
import { formatPKR, formatPostedDate } from '../data/products';
import type { Product } from '../types/marketplace';
import ProductCard from './ProductCard';
import ProductVisual from './ProductVisual';

interface ItemDetailsPageProps {
  product: Product;
  relatedProducts: Product[];
  onBack: () => void;
  onSelectCategory: (category: Product['category']) => void;
  onSelectProduct: (product: Product) => void;
  onReportAd: (productTitle: string) => void;
}

export default function ItemDetailsPage({
  product,
  relatedProducts,
  onBack,
  onSelectCategory,
  onSelectProduct,
  onReportAd,
}: ItemDetailsPageProps) {
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [copiedPhone, setCopiedPhone] = useState(false);

  const hasPhoto = product.images.length > 0;
  const activeImage = hasPhoto ? product.images[selectedImageIndex] || product.images[0] : undefined;

  const cleanDigits = product.sellerPhone.replace(/[^0-9]/g, '');
  const prefilledMessage = encodeURIComponent(
    `Assalam-o-Alaikum ${product.sellerName}, I saw your listing "${product.title}" (${formatPKR(
      product.price
    )}) on CampusTech. Is it still available?`
  );
  const whatsappUrl = `https://wa.me/${cleanDigits}?text=${prefilledMessage}`;

  const handleCopyPhone = async () => {
    try {
      await navigator.clipboard.writeText(product.sellerPhone);
      setCopiedPhone(true);
      window.setTimeout(() => setCopiedPhone(false), 2000);
    } catch {
      setCopiedPhone(false);
    }
  };

  return (
    <div className="bg-surface-canvas pb-16 sm:pb-20">
      {/* Breadcrumb bar */}
      <div className="border-b border-slate-200/80 bg-white">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-2 text-sm text-ink-muted">
            <button
              type="button"
              onClick={onBack}
              className="inline-flex cursor-pointer items-center gap-1.5 font-medium text-navy-900 transition-colors hover:text-brand-orange-ink whitespace-nowrap shrink-0"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Back to listings
            </button>
            <span aria-hidden="true" className="text-slate-300">
              /
            </span>
            <button
              type="button"
              onClick={() => onSelectCategory(product.category)}
              className="cursor-pointer transition-colors hover:text-navy-900 whitespace-nowrap shrink-0"
            >
              {product.category}
            </button>
            <span aria-hidden="true" className="text-slate-300">
              /
            </span>
            <span className="truncate font-medium text-ink-primary max-w-[200px] sm:max-w-xs">
              {product.title}
            </span>
          </div>

          <span className="font-mono text-xs text-ink-muted tabular-nums">
            ID: {product.id.toUpperCase()}
          </span>
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-4 pt-8 sm:px-6 lg:px-8">
        <div className="grid items-start gap-8 lg:grid-cols-12">
          {/* Left column: Image gallery + full description + specs */}
          <div className="space-y-6 lg:col-span-7">
            {/* Primary image gallery */}
            <div className="overflow-hidden rounded-2xl border border-slate-200/90 bg-white">
              <div className="aspect-[4/3] w-full bg-surface-muted">
                <ProductVisual
                  src={activeImage}
                  visualKey={product.visualKey}
                  alt={product.title}
                  priority
                />
              </div>

              {hasPhoto && product.images.length > 1 && (
                <div className="flex gap-3 border-t border-slate-100 p-4 overflow-x-auto">
                  {product.images.map((imgUrl, idx) => (
                    <button
                      key={imgUrl}
                      type="button"
                      onClick={() => setSelectedImageIndex(idx)}
                      className={`h-16 w-20 cursor-pointer overflow-hidden rounded-lg border-2 transition-all shrink-0 ${
                        selectedImageIndex === idx
                          ? 'border-brand-orange'
                          : 'border-transparent opacity-75 hover:opacity-100'
                      }`}
                      aria-label={`View image ${idx + 1} of ${product.title}`}
                    >
                      <ProductVisual src={imgUrl} alt={`${product.title} preview ${idx + 1}`} />
                    </button>
                  ))}
                </div>
              )}

              {!hasPhoto && (
                <div className="border-t border-slate-100 px-4 py-3 text-xs text-ink-muted">
                  Illustrative hardware preview for Phase 1 sample listing. Seller photos will appear here in Phase 2.
                </div>
              )}
            </div>

            {/* Description card */}
            <section className="rounded-2xl border border-slate-200/90 bg-white p-6">
              <h2 className="font-display text-lg font-bold text-navy-900">
                Description
              </h2>
              <p className="mt-3 text-[15px] leading-relaxed text-ink-secondary">
                {product.description}
              </p>
            </section>

            {/* Specifications table */}
            <section className="rounded-2xl border border-slate-200/90 bg-white p-6">
              <h2 className="font-display text-lg font-bold text-navy-900">
                Key Specifications
              </h2>
              <dl className="mt-4 divide-y divide-slate-100 border-t border-slate-100">
                {product.specs.map((spec) => (
                  <div
                    key={spec.label}
                    className="grid grid-cols-1 gap-1 py-3 text-sm sm:grid-cols-3 sm:gap-4"
                  >
                    <dt className="font-medium text-ink-muted">{spec.label}</dt>
                    <dd className="font-medium text-navy-900 sm:col-span-2 tabular-nums">
                      {spec.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </section>
          </div>

          {/* Right column: Sticky purchase / contact module */}
          <div className="space-y-5 lg:sticky lg:top-24 lg:col-span-5">
            {/* Primary price & metadata panel */}
            <section className="rounded-2xl border border-slate-200/90 bg-white p-6">
              <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-ink-muted">
                <span>{product.category}</span>
                <span aria-hidden="true">·</span>
                <span className="font-semibold text-navy-900">{product.condition}</span>
              </div>

              <h1 className="mt-2 font-display text-2xl font-bold leading-tight tracking-tight text-navy-900 text-balance sm:text-[1.75rem]">
                {product.title}
              </h1>

              <p className="mt-3 font-display text-3xl font-bold tracking-tight text-navy-900 tabular-nums">
                {formatPKR(product.price)}
              </p>

              <div className="mt-5 space-y-2.5 border-t border-slate-100 pt-4 text-sm text-ink-secondary">
                <div className="flex items-center gap-2.5">
                  <MapPin className="h-4 w-4 shrink-0 text-slate-400" strokeWidth={1.8} />
                  <span>{product.sellerArea}</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Calendar className="h-4 w-4 shrink-0 text-slate-400" strokeWidth={1.8} />
                  <span className="tabular-nums">
                    Posted on {formatPostedDate(product.datePosted)}
                  </span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Tag className="h-4 w-4 shrink-0 text-slate-400" strokeWidth={1.8} />
                  <span>Condition: {product.condition}</span>
                </div>
              </div>

              {/* Contact Seller CTA */}
              <div className="mt-6 space-y-3 border-t border-slate-100 pt-5">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-brand-orange px-5 text-sm font-bold text-navy-900 transition-colors hover:bg-brand-orange-hover focus-visible:outline-2 focus-visible:outline-offset-2"
                >
                  <MessageCircle className="h-5 w-5" strokeWidth={2} />
                  <span>Contact Seller on WhatsApp</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyPhone}
                  className="inline-flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-slate-200 bg-surface-canvas px-4 text-sm font-medium text-navy-900 transition-colors hover:border-slate-300 hover:bg-slate-100"
                >
                  {copiedPhone ? (
                    <>
                      <Check className="h-4 w-4 text-navy-900" />
                      <span>Demo number copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4 text-slate-500" />
                      <span className="font-mono tabular-nums">{product.sellerPhone}</span>
                      <span className="text-xs text-ink-muted">(Demo)</span>
                    </>
                  )}
                </button>

                <p className="text-center text-xs leading-relaxed text-ink-muted">
                  Demonstration data only — this button opens WhatsApp with a sample number and pre-filled message.
                </p>
              </div>
            </section>

            {/* Seller Information card */}
            <section className="rounded-2xl border border-slate-200/90 bg-white p-6">
              <h2 className="font-display text-base font-bold text-navy-900">
                Seller Information
              </h2>

              <div className="mt-4 flex items-start gap-3.5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-navy-900 font-display text-base font-bold text-white">
                  {product.sellerName
                    .split(' ')
                    .map((n) => n[0])
                    .slice(0, 2)
                    .join('')}
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                    <p className="font-display text-base font-semibold text-navy-900">
                      {product.sellerName}
                    </p>
                    {product.sellerVerified && (
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-brand-orange-ink">
                        <ShieldCheck className="h-3.5 w-3.5" strokeWidth={2} />
                        Phone Verified
                      </span>
                    )}
                  </div>
                  <p className="mt-0.5 text-sm text-ink-muted">{product.sellerArea}</p>
                </div>
              </div>

              <div className="mt-4 rounded-xl bg-surface-canvas p-3.5 text-xs leading-relaxed text-ink-secondary">
                {product.sellerVerified
                  ? 'Phone verification confirms ownership of the listed phone number only. It does not guarantee product quality, authenticity, or seller honesty.'
                  : 'This seller has not completed phone verification yet. Take extra care to inspect the product thoroughly in a safe public place.'}
              </div>

              <button
                type="button"
                onClick={() => onReportAd(product.title)}
                className="mt-4 inline-flex cursor-pointer items-center gap-1.5 text-xs font-semibold text-slate-600 transition-colors hover:text-navy-900"
              >
                <Flag className="h-3.5 w-3.5" aria-hidden="true" />
                Report Ad
              </button>
            </section>

            {/* Required Safety Notice */}
            <section className="rounded-2xl border border-amber-200/80 bg-amber-50/70 p-5">
              <div className="flex items-start gap-3">
                <ShieldAlert
                  className="mt-0.5 h-5 w-5 shrink-0 text-brand-orange-ink"
                  strokeWidth={1.9}
                />
                <div>
                  <h2 className="font-display text-sm font-bold text-navy-900">
                    Safety Notice
                  </h2>
                  <p className="mt-1 text-xs leading-relaxed text-slate-700">
                    Always inspect the item before making payment. CampusTech does not guarantee the condition or authenticity of listed products.
                  </p>
                </div>
              </div>
            </section>
          </div>
        </div>

        {/* Related listings */}
        {relatedProducts.length > 0 && (
          <section className="mt-16 border-t border-slate-200/80 pt-12">
            <div className="flex items-baseline justify-between gap-4">
              <h2 className="font-display text-xl font-bold tracking-tight text-navy-900 sm:text-2xl">
                More to Explore
              </h2>
              <button
                type="button"
                onClick={onBack}
                className="cursor-pointer text-sm font-semibold text-brand-orange-ink transition-colors hover:text-navy-900 whitespace-nowrap shrink-0"
              >
                View all listings
              </button>
            </div>

            <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {relatedProducts.map((item) => (
                <ProductCard key={item.id} product={item} onSelect={onSelectProduct} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
