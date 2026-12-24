import type { CategoryMeta, Product, ProductCategory } from '../types/marketplace';

/**
 * Sample catalog for Phase 1 frontend development.
 * Structured to map directly to a future Supabase `listings` table.
 * All seller phone numbers below are strictly demonstration data.
 */
export const CATEGORIES: CategoryMeta[] = [
  {
    id: 'Laptops',
    label: 'Laptops',
    shortLabel: 'Laptops',
    description: 'Business ultrabooks, coding rigs, and student notebooks',
  },
  {
    id: 'PC Parts',
    label: 'PC Parts',
    shortLabel: 'PC Parts',
    description: 'Graphics cards, RAM kits, processors, and motherboards',
  },
  {
    id: 'Keyboards & Mice',
    label: 'Keyboards & Mice',
    shortLabel: 'Peripherals',
    description: 'Mechanical boards, wireless mice, and desk controls',
  },
  {
    id: 'Headphones',
    label: 'Headphones',
    shortLabel: 'Headphones',
    description: 'Wired studio monitors, headsets, and lecture audio',
  },
  {
    id: 'Storage',
    label: 'Storage',
    shortLabel: 'Storage',
    description: 'SATA SSDs, NVMe drives, and external backup units',
  },
  {
    id: 'Other Accessories',
    label: 'Other Accessories',
    shortLabel: 'Accessories',
    description: 'USB-C hubs, original chargers, cables, and adapters',
  },
];

export const FEATURED_PRODUCTS: Product[] = [
  {
    id: 'ct-101',
    title: 'Dell Latitude 7490',
    category: 'Laptops',
    price: 45000,
    condition: 'Used',
    location: 'Mardan',
    sellerArea: 'Sheikh Maltoon Town, Mardan',
    description:
      'Clean matte-black Dell Latitude 7490 used primarily for software engineering coursework and documentation. Keyboard has zero wear, matte IPS screen has no dead pixels or white spots, and the battery comfortably holds around 4.5 hours on balanced Wi-Fi usage. Comes with the original 65W barrel adapter. Buyers near Mardan are welcome to inspect RAM, SSD health, and hinges in person before paying.',
    images: ['/src/assets/images/dell_latitude_7490_1798126783344.jpg'],
    sellerName: 'Hamza Tariq',
    sellerVerified: true,
    sellerPhone: '+923000000101',
    datePosted: '2026-12-22',
    featured: true,
    specs: [
      { label: 'Processor', value: 'Intel Core i5-8350U (8th Gen)' },
      { label: 'Memory', value: '8GB DDR4 (2400 MHz)' },
      { label: 'Storage', value: '256GB NVMe M.2 SSD' },
      { label: 'Display', value: '14.0" Full HD Anti-Glare IPS' },
      { label: 'Included', value: 'Original 65W Dell Charger' },
    ],
  },
  {
    id: 'ct-102',
    title: 'HP EliteBook 840 G5',
    category: 'Laptops',
    price: 52000,
    condition: 'Good',
    location: 'Peshawar',
    sellerArea: 'University Town, Peshawar',
    description:
      'Brushed silver aluminum HP EliteBook 840 G5 in solid mechanical and cosmetic condition. Ideal for CS students, remote freelancers, and office workflows. Bang & Olufsen tuned speakers are crisp, backlit keyboard works smoothly, and fingerprint login is tested. Minor hairline mark on the bottom lid only; top chassis and palm rest look sharp.',
    images: ['/src/assets/images/hp_elitebook_840_g5_1798126784827.jpg'],
    sellerName: 'Ayesha Siddiqui',
    sellerVerified: true,
    sellerPhone: '+923000000102',
    datePosted: '2026-12-23',
    featured: true,
    specs: [
      { label: 'Processor', value: 'Intel Core i5-8250U (Quad-Core)' },
      { label: 'Memory', value: '16GB DDR4 Dual-Channel' },
      { label: 'Storage', value: '256GB PCIe SSD' },
      { label: 'Display', value: '14.0" FHD Narrow Bezel' },
      { label: 'Battery', value: 'Approx. 5 hrs light use' },
    ],
  },
  {
    id: 'ct-103',
    title: 'Logitech Wireless Mouse',
    category: 'Keyboards & Mice',
    price: 2500,
    condition: 'Like New',
    location: 'Islamabad',
    sellerArea: 'Sector F-10 Markaz, Islamabad',
    description:
      'Ergonomic wireless mouse in matte graphite finish, barely used for three weeks before switching to a vertical mouse. All left/right switches, side navigation buttons, and the weighted metallic scroll wheel feel factory fresh. Includes the original USB nano receiver stored neatly inside the battery bay.',
    images: ['/src/assets/images/logitech_wireless_mouse_1798126784828.jpg'],
    sellerName: 'Usman Farooq',
    sellerVerified: true,
    sellerPhone: '+923000000103',
    datePosted: '2026-12-23',
    featured: true,
    specs: [
      { label: 'Connectivity', value: '2.4GHz USB Nano Receiver' },
      { label: 'Sensor DPI', value: 'Adjustable up to 4000 DPI' },
      { label: 'Buttons', value: '6 Programmable Buttons' },
      { label: 'Battery', value: '1× AA (fresh cell included)' },
      { label: 'Weight', value: '99g contoured grip' },
    ],
  },
  {
    id: 'ct-104',
    title: 'Mechanical Gaming Keyboard',
    category: 'Keyboards & Mice',
    price: 4500,
    condition: 'Used',
    location: 'Lahore',
    sellerArea: 'Gulberg III, Lahore',
    description:
      'Compact tenkeyless (87-key) mechanical keyboard with tactile brown switches and subtle warm amber backlighting. Doubleshot PBT keycaps show minimal shine and have been freshly cleaned. Ideal for late-night coding or FPS gaming without hogging hostel desk space. Detachable braided USB cable included.',
    images: ['/src/assets/images/mechanical_gaming_keyboard_1798126787328.jpg'],
    sellerName: 'Bilal Mahmood',
    sellerVerified: false,
    sellerPhone: '+923000000104',
    datePosted: '2026-12-21',
    featured: true,
    specs: [
      { label: 'Layout', value: 'TKL (87 Keys, Compact)' },
      { label: 'Switches', value: 'Tactile Brown Mechanical' },
      { label: 'Keycaps', value: 'Matte PBT Doubleshot' },
      { label: 'Backlight', value: 'Warm Amber LED (Adjustable)' },
      { label: 'Cable', value: 'Braided Detachable USB-A' },
    ],
  },
  {
    id: 'ct-105',
    title: 'Samsung 500GB SSD',
    category: 'Storage',
    price: 6000,
    condition: 'Good',
    location: 'Karachi',
    sellerArea: 'Gulshan-e-Iqbal, Karachi',
    description:
      '2.5-inch SATA III 6Gb/s internal solid state drive pulled from a working workstation upgrade. Health checks out cleanly at 94% remaining endurance with zero bad sectors. Great affordable speed boost for older laptops or desktop boot drives. Buyer can bring an enclosure or test via SATA before final handover.',
    images: ['/src/assets/images/samsung_500gb_ssd_1798126786931.jpg'],
    sellerName: 'Zainab Raza',
    sellerVerified: true,
    sellerPhone: '+923000000105',
    datePosted: '2026-12-20',
    featured: true,
    specs: [
      { label: 'Capacity', value: '500GB' },
      { label: 'Interface', value: 'SATA III 6Gb/s (2.5-inch)' },
      { label: 'Sequential Read', value: 'Up to 550 MB/s' },
      { label: 'Health Status', value: '94% Good (SMART tested)' },
      { label: 'Form Factor', value: '7mm Slim Aluminum Shell' },
    ],
  },
  {
    id: 'ct-106',
    title: 'JBL Wired Headphones',
    category: 'Headphones',
    price: 3000,
    condition: 'Like New',
    location: 'Rawalpindi',
    sellerArea: 'Saddar, Rawalpindi',
    description:
      'Over-ear wired headphones in matte black with soft memory-foam leatherette earcups. Very lightly used indoors for online lectures and video editing. Gold-plated 3.5mm braided cable has zero static or loose contact. Clean, sanitized cushions and foldable swivel hinges make them easy to carry in a backpack.',
    images: ['/src/assets/images/jbl_wired_headphones_1798126787533.jpg'],
    sellerName: 'Saad Qureshi',
    sellerVerified: true,
    sellerPhone: '+923000000106',
    datePosted: '2026-12-24',
    featured: true,
    specs: [
      { label: 'Driver Size', value: '40mm Dynamic Drivers' },
      { label: 'Connection', value: '3.5mm Gold-Plated Wired' },
      { label: 'Cable Length', value: '1.8m Braided Detachable' },
      { label: 'Design', value: 'Foldable Closed-Back Over-Ear' },
      { label: 'Weight', value: '245g' },
    ],
  },
];

export const LATEST_PRODUCTS: Product[] = [
  {
    id: 'ct-201',
    title: 'Corsair 16GB DDR4 3200MHz Kit',
    category: 'PC Parts',
    price: 9500,
    condition: 'Like New',
    location: 'Lahore',
    sellerArea: 'Model Town, Lahore',
    description:
      'Matched dual-channel desktop memory kit (2×8GB) running at 3200MHz CL16 with XMP 2.0 support. Pulled cleanly from a custom Ryzen build after upgrading to 32GB. Tested with zero errors across full memory diagnostic loops.',
    images: [],
    visualKey: 'ram-ddr4',
    sellerName: 'Daniyal Ahmed',
    sellerVerified: true,
    sellerPhone: '+923000000201',
    datePosted: '2026-12-24',
    featured: false,
    specs: [
      { label: 'Capacity', value: '16GB (2 × 8GB Kit)' },
      { label: 'Speed', value: '3200 MHz DDR4' },
      { label: 'Latency', value: 'CL16-20-20-38' },
      { label: 'Voltage', value: '1.35V (XMP 2.0 Ready)' },
    ],
  },
  {
    id: 'ct-202',
    title: 'Anker 7-in-1 USB-C Hub',
    category: 'Other Accessories',
    price: 5200,
    condition: 'Used',
    location: 'Islamabad',
    sellerArea: 'Blue Area, Islamabad',
    description:
      'Compact anodized aluminum USB-C hub with 4K HDMI, two USB-A 3.0 ports, SD/microSD card readers, and 100W Power Delivery pass-through. Tested with MacBook Air, Dell Latitude, and HP EliteBook laptops.',
    images: [],
    visualKey: 'usbc-hub',
    sellerName: 'Hina Kamran',
    sellerVerified: true,
    sellerPhone: '+923000000202',
    datePosted: '2026-12-23',
    featured: false,
    specs: [
      { label: 'Video Output', value: 'HDMI 4K @ 30Hz' },
      { label: 'Pass-Through', value: 'Up to 100W USB-C PD' },
      { label: 'Data Ports', value: '2× USB 3.0 + SD/TF' },
      { label: 'Build', value: 'Space Gray Aluminum' },
    ],
  },
  {
    id: 'ct-203',
    title: 'Zotac GTX 1660 Super 6GB',
    category: 'PC Parts',
    price: 42000,
    condition: 'Good',
    location: 'Rawalpindi',
    sellerArea: 'Bahria Town Phase 4, Rawalpindi',
    description:
      'Dual-fan GTX 1660 Super 6GB GDDR6 used only for light 1080p gaming and Blender coursework. Never mined, original factory seal intact, runs cool under 69°C on extended stress tests. Welcome to benchmark before buying.',
    images: [],
    visualKey: 'gpu-card',
    sellerName: 'Omer Shah',
    sellerVerified: true,
    sellerPhone: '+923000000203',
    datePosted: '2026-12-22',
    featured: false,
    specs: [
      { label: 'VRAM', value: '6GB GDDR6' },
      { label: 'Cooling', value: 'Dual-Fan Compact Shroud' },
      { label: 'Outputs', value: '3× DisplayPort, 1× HDMI' },
      { label: 'Power', value: 'Single 8-pin (125W TDP)' },
    ],
  },
  {
    id: 'ct-204',
    title: 'WD Blue 1TB NVMe M.2 SSD',
    category: 'Storage',
    price: 13500,
    condition: 'Like New',
    location: 'Karachi',
    sellerArea: 'PECHS Block 6, Karachi',
    description:
      'Fast PCIe Gen3 x4 NVMe M.2 2280 solid state drive with low power-on hours. Perfect upgrade for gaming laptops or university workstations needing quick boot times and spacious project storage.',
    images: [],
    visualKey: 'nvme-ssd',
    sellerName: 'Farhan Ali',
    sellerVerified: false,
    sellerPhone: '+923000000204',
    datePosted: '2026-12-21',
    featured: false,
    specs: [
      { label: 'Capacity', value: '1TB NVMe' },
      { label: 'Form Factor', value: 'M.2 2280' },
      { label: 'Interface', value: 'PCIe Gen3 x4' },
      { label: 'Sequential Read', value: 'Up to 3,500 MB/s' },
    ],
  },
  {
    id: 'ct-205',
    title: 'HyperX Cloud Stinger Core',
    category: 'Headphones',
    price: 4800,
    condition: 'Good',
    location: 'Peshawar',
    sellerArea: 'Hayatabad Phase 3, Peshawar',
    description:
      'Lightweight wired gaming headset with swivel-to-mute microphone and breathable fabric earpads. Clear voice pickup for Discord, Zoom, and gaming lobbies. Works across PC, laptops, and console controllers.',
    images: [],
    visualKey: 'gaming-headset',
    sellerName: 'Salman Khan',
    sellerVerified: true,
    sellerPhone: '+923000000205',
    datePosted: '2026-12-20',
    featured: false,
    specs: [
      { label: 'Drivers', value: '40mm Directional' },
      { label: 'Microphone', value: 'Noise-Cancelling Swivel' },
      { label: 'Connector', value: '3.5mm 4-Pole Audio Jack' },
      { label: 'Weight', value: '215g Lightweight Frame' },
    ],
  },
  {
    id: 'ct-206',
    title: 'Dell 65W Type-C Laptop Charger',
    category: 'Other Accessories',
    price: 3800,
    condition: 'Like New',
    location: 'Mardan',
    sellerArea: 'Baghdada, Mardan',
    description:
      'Genuine Dell 65W USB-C power adapter compatible with Latitude, XPS, and most USB-C ultrabooks. Thick power cord and connector tip are clean with no fraying or overheating. Tested output under load.',
    images: [],
    visualKey: 'usbc-charger',
    sellerName: 'Kamran Zeb',
    sellerVerified: false,
    sellerPhone: '+923000000206',
    datePosted: '2026-12-19',
    featured: false,
    specs: [
      { label: 'Power Output', value: '65W (20V / 3.25A)' },
      { label: 'Connector', value: 'USB Type-C' },
      { label: 'Cable', value: '1.8m Heavy-Duty AC Cord' },
      { label: 'Compatibility', value: 'Latitude, XPS & PD Laptops' },
    ],
  },
];

export const ALL_PRODUCTS: Product[] = [...FEATURED_PRODUCTS, ...LATEST_PRODUCTS];

export const CITIES: string[] = Array.from(
  new Set(ALL_PRODUCTS.map((item) => item.location))
).sort();

export function formatPKR(amount: number): string {
  return `Rs. ${amount.toLocaleString('en-PK')}`;
}

export function formatPostedDate(isoDate: string): string {
  const date = new Date(`${isoDate}T00:00:00`);
  if (Number.isNaN(date.getTime())) {
    return isoDate;
  }
  return date.toLocaleDateString('en-PK', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

export function getCategoryCount(category: ProductCategory): number {
  return ALL_PRODUCTS.filter((item) => item.category === category).length;
}
