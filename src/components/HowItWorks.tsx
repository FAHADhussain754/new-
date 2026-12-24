import { MessageCircle, Scale, Search } from 'lucide-react';

const STEPS = [
  {
    number: '01',
    title: 'Discover products',
    description:
      'Browse laptops, PC components, peripherals, and storage listed by students and tech enthusiasts across major cities in Pakistan.',
    icon: Search,
  },
  {
    number: '02',
    title: 'Compare prices and conditions',
    description:
      'Review honest condition ratings, detailed specs, PKR pricing, and seller area side by side before reaching out.',
    icon: Scale,
  },
  {
    number: '03',
    title: 'Contact sellers directly',
    description:
      'Message the seller straight on WhatsApp, arrange a public campus or market meetup, inspect the hardware, and buy with confidence.',
    icon: MessageCircle,
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="border-t border-slate-200/80 bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="font-display text-2xl font-bold tracking-tight text-navy-900 text-balance sm:text-3xl">
            How CampusTech Works
          </h2>
          <p className="mt-2.5 text-base text-ink-secondary">
            Direct peer-to-peer tech buying and selling built for clarity and speed.
          </p>
        </div>

        <div className="mt-10 grid gap-8 md:grid-cols-3">
          {STEPS.map((step) => {
            const Icon = step.icon;
            return (
              <div
                key={step.number}
                className="flex flex-col border-t border-slate-200 pt-6"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-sm font-medium text-brand-orange-ink tabular-nums">
                    {step.number}.
                  </span>
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-surface-muted text-navy-900">
                    <Icon className="h-5 w-5" strokeWidth={1.8} />
                  </div>
                </div>
                <h3 className="mt-5 font-display text-lg font-semibold text-navy-900">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                  {step.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
