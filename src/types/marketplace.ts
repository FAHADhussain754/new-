export type ProductCategory =
  | 'Laptops'
  | 'PC Parts'
  | 'Keyboards & Mice'
  | 'Headphones'
  | 'Storage'
  | 'Other Accessories';

export type ProductCondition = 'Like New' | 'Good' | 'Used';

export type HardwareVisualKey =
  | 'ram-ddr4'
  | 'usbc-hub'
  | 'gpu-card'
  | 'nvme-ssd'
  | 'gaming-headset'
  | 'usbc-charger';

export interface ProductSpec {
  label: string;
  value: string;
}

export interface Product {
  id: string;
  title: string;
  category: ProductCategory;
  price: number;
  condition: ProductCondition;
  location: string;
  sellerArea: string;
  description: string;
  images: string[];
  visualKey?: HardwareVisualKey;
  sellerName: string;
  sellerVerified: boolean;
  sellerPhone: string;
  datePosted: string;
  featured: boolean;
  specs: ProductSpec[];
}

export interface CategoryMeta {
  id: ProductCategory;
  label: string;
  shortLabel: string;
  description: string;
}

export type SortOption = 'newest' | 'price-asc' | 'price-desc';

export interface FilterState {
  searchQuery: string;
  category: ProductCategory | 'All';
  minPrice: string;
  maxPrice: string;
  city: string;
  sort: SortOption;
}

export type DemoModalType = 'post' | 'signin' | 'report' | 'about' | 'contact' | null;
