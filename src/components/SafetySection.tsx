import { AlertTriangle, Eye, MapPin, ShieldAlert } from 'lucide-react';

const SAFETY_POINTS = [
  {
    title: 'Always inspect the product before paying.',
    detail: 'Power on laptops, test keyboard keys, check battery wear, and verify storage health before handing over cash.',
    icon: Eye,
  },
  {
    title: 'Meet sellers in a safe public place where possible.',
    detail: 'Choose well-lit university cafés, campus gates, or busy market plazas during daylight hours.',
    icon: MapPin,
  },
  {
    title: 'Avoid paying in advance to unknown sellers.',
    detail: 'Never transfer booking fees, delivery advances, or JazzCash/EasyPaisa payments before seeing the item in person.',
    icon: AlertTriangle,
  },
  {
    title: 'Phone verification does not guarantee product quality or seller honesty.',
    detail: 'A verified indicator only confirms ownership of a phone number — always exercise personal judgment.',
    icon: ShieldAlert,
  },
];

export default function SafetySection() {
  return (
    <section id="safety" className="border-t border-slate-200/80 bg-navy-900 py-16 text-white sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <p className="text-sm font-semibold text-brand-orange">Buyer Safety</p>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-white text-balance sm:text-3xl">
              Trade Smart. Stay Protected.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-300">
              CampusTech connects buyers and sellers directly. Following these practical precautions helps keep every local handover straightforward and secure.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-8">
            {SAFETY_POINTS.map((point) => {
              const Icon = point.icon;
              return (
                <div
                  key={point.title}
                  className="rounded-xl border border-white/12 bg-navy-800/80 p-5"
                >
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-orange/15 text-brand-orange">
                    <Icon className="h-4.5 w-4.5" strokeWidth={1.9} />
                  </div>
                  <h3 className="mt-4 font-display text-[15px] font-semibold leading-snug text-white">
                    {point.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
                    {point.detail}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
