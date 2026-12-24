import { MapPin, ShieldCheck } from 'lucide-react';
import { formatPKR } from '../data/products';
import type { Product } from '../types/marketplace';
import ProductVisual from './ProductVisual';

interface ProductCardProps {
  product: Product;
  onSelect: (product: Product) => void;
}

export default function ProductCard({ product, onSelect }: ProductCardProps) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-xl border border-slate-200/90 bg-white transition-all duration-150 hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-md">
      <button
        type="button"
        onClick={() => onSelect(product)}
        className="flex h-full w-full cursor-pointer flex-col text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px]"
      >
        {/* 4:3 consistent media frame */}
        <div className="relative aspect-[4/3] w-full overflow-hidden bg-surface-muted">
          <ProductVisual
            src={product.images[0]}
            visualKey={product.visualKey}
            alt={product.title}
            className="transition-transform duration-300 group-hover:scale-[1.03]"
          />
        </div>

        {/* Clean zero-pill metadata & uniform baseline */}
        <div className="flex flex-1 flex-col p-4 sm:p-5">
          <div className="flex items-center gap-1.5 text-xs font-medium text-ink-muted">
            <span className="truncate">{product.category}</span>
            <span aria-hidden="true">·</span>
            <span className="shrink-0 text-slate-700">{product.condition}</span>
          </div>

          <h3 className="mt-1.5 font-display text-base font-semibold leading-snug text-navy-900 transition-colors group-hover:text-brand-orange-ink">
            {product.title}
          </h3>

          <p className="mt-2 mb-4 font-display text-lg font-bold tracking-tight text-navy-900 tabular-nums">
            {formatPKR(product.price)}
          </p>

          <div className="mt-auto flex items-center justify-between gap-2 border-t border-slate-100 pt-3 text-xs text-ink-muted">
            <span className="inline-flex min-w-0 items-center gap-1 truncate">
              <MapPin className="h-3.5 w-3.5 shrink-0 text-slate-400" strokeWidth={1.8} />
              <span className="truncate">{product.location}</span>
            </span>

            {product.sellerVerified && (
              <span className="inline-flex shrink-0 items-center gap-1 font-medium text-navy-800">
                <ShieldCheck className="h-3.5 w-3.5 text-brand-orange-ink" strokeWidth={2} />
                <span>Verified</span>
              </span>
            )}
          </div>
        </div>
      </button>
    </article>
  );
}
