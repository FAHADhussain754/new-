import {
  Cable,
  Cpu,
  HardDrive,
  Headphones,
  Keyboard,
  Laptop,
} from 'lucide-react';
import type { CategoryMeta, ProductCategory } from '../types/marketplace';

const CATEGORY_ICON_MAP: Record<ProductCategory, typeof Laptop> = {
  Laptops: Laptop,
  'PC Parts': Cpu,
  'Keyboards & Mice': Keyboard,
  Headphones: Headphones,
  Storage: HardDrive,
  'Other Accessories': Cable,
};

interface CategoryCardProps {
  category: CategoryMeta;
  count: number;
  isActive: boolean;
  onSelect: (category: ProductCategory) => void;
}

export default function CategoryCard({
  category,
  count,
  isActive,
  onSelect,
}: CategoryCardProps) {
  const Icon = CATEGORY_ICON_MAP[category.id];

  return (
    <button
      type="button"
      onClick={() => onSelect(category.id)}
      className={`group flex w-full cursor-pointer flex-col items-start rounded-xl border p-5 text-left transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 ${
        isActive
          ? 'border-navy-900 bg-navy-900 text-white shadow-sm'
          : 'border-slate-200/90 bg-white text-ink-primary hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-md'
      }`}
    >
      <div
        className={`mb-4 flex h-10 w-10 items-center justify-center rounded-lg transition-colors ${
          isActive
            ? 'bg-brand-orange text-navy-900'
            : 'bg-surface-muted text-navy-900 group-hover:bg-brand-orange/15 group-hover:text-brand-orange-ink'
        }`}
      >
        <Icon className="h-5 w-5" strokeWidth={1.8} />
      </div>

      <h3 className="font-display text-base font-semibold leading-snug tracking-tight">
        {category.label}
      </h3>
      <p
        className={`mt-1 text-xs tabular-nums ${
          isActive ? 'text-slate-300' : 'text-ink-muted'
        }`}
      >
        {count} {count === 1 ? 'listing' : 'listings'}
      </p>
    </button>
  );
}
