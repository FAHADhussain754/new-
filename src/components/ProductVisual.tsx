import { useState } from 'react';
import { Package } from 'lucide-react';
import type { HardwareVisualKey } from '../types/marketplace';

interface ProductVisualProps {
  src?: string;
  visualKey?: HardwareVisualKey;
  alt: string;
  className?: string;
  priority?: boolean;
}

function HardwareSchematic({ visualKey }: { visualKey: HardwareVisualKey }) {
  return (
    <div className="relative flex h-full w-full items-center justify-center bg-gradient-to-br from-[#F1F3F6] via-[#EBEEF3] to-[#E3E7EE] p-6 select-none">
      {/* Subtle studio shadow */}
      <div
        className="absolute bottom-[18%] left-1/2 h-4 w-[56%] -translate-x-1/2 rounded-full bg-navy-900/10 blur-md"
        aria-hidden="true"
      />

      {visualKey === 'ram-ddr4' && (
        <svg viewBox="0 0 280 180" className="relative h-full w-full max-w-[260px]" aria-hidden="true">
          {/* Upper RAM module */}
          <g transform="translate(18, 42) rotate(-3)">
            <rect x="0" y="0" width="236" height="44" rx="5" fill="#101D35" />
            <rect x="6" y="6" width="224" height="32" rx="3" fill="#182949" />
            <path d="M12 10h212" stroke="#F59E0B" strokeWidth="2.5" strokeLinecap="round" opacity="0.9" />
            <rect x="18" y="18" width="42" height="14" rx="2" fill="#223862" />
            <rect x="68" y="18" width="42" height="14" rx="2" fill="#223862" />
            <rect x="118" y="18" width="42" height="14" rx="2" fill="#223862" />
            <rect x="168" y="18" width="42" height="14" rx="2" fill="#223862" />
            <rect x="10" y="42" width="110" height="7" rx="1" fill="#D4A042" />
            <rect x="128" y="42" width="98" height="7" rx="1" fill="#D4A042" />
          </g>
          {/* Lower RAM module */}
          <g transform="translate(26, 98) rotate(2)">
            <rect x="0" y="0" width="236" height="44" rx="5" fill="#1E293B" />
            <rect x="6" y="6" width="224" height="32" rx="3" fill="#0F172A" />
            <path d="M12 10h212" stroke="#F59E0B" strokeWidth="2.5" strokeLinecap="round" opacity="0.7" />
            <text x="118" y="29" textAnchor="middle" fill="#CBD5E1" fontSize="11" fontFamily="monospace" fontWeight="600">
              DDR4 3200 · 2×8GB
            </text>
            <rect x="10" y="42" width="110" height="7" rx="1" fill="#D4A042" />
            <rect x="128" y="42" width="98" height="7" rx="1" fill="#D4A042" />
          </g>
        </svg>
      )}

      {visualKey === 'usbc-hub' && (
        <svg viewBox="0 0 280 180" className="relative h-full w-full max-w-[260px]" aria-hidden="true">
          {/* Braided cable */}
          <path
            d="M42 96 C20 96, 18 54, 48 48"
            fill="none"
            stroke="#1E293B"
            strokeWidth="7"
            strokeLinecap="round"
          />
          <rect x="44" y="38" width="24" height="16" rx="3" fill="#334155" />
          <rect x="68" y="42" width="10" height="8" rx="1.5" fill="#94A3B8" />
          {/* Main aluminum body */}
          <rect x="42" y="70" width="196" height="58" rx="10" fill="#475569" />
          <rect x="42" y="66" width="196" height="54" rx="10" fill="#64748B" />
          <rect x="46" y="70" width="188" height="46" rx="7" fill="#334155" />
          {/* Top accent */}
          <rect x="62" y="80" width="44" height="4" rx="2" fill="#F59E0B" opacity="0.9" />
          <text x="62" y="102" fill="#E2E8F0" fontSize="11" fontFamily="monospace" fontWeight="500">
            7-IN-1 USB-C · 4K HDMI
          </text>
          {/* Side ports */}
          <rect x="62" y="116" width="22" height="5" rx="1" fill="#0F172A" />
          <rect x="94" y="116" width="22" height="5" rx="1" fill="#0F172A" />
          <rect x="128" y="116" width="28" height="5" rx="1" fill="#0F172A" />
          <rect x="168" y="116" width="18" height="5" rx="1" fill="#0F172A" />
          <rect x="196" y="116" width="16" height="5" rx="1" fill="#0F172A" />
        </svg>
      )}

      {visualKey === 'gpu-card' && (
        <svg viewBox="0 0 280 180" className="relative h-full w-full max-w-[260px]" aria-hidden="true">
          {/* PCIe Bracket */}
          <rect x="26" y="34" width="8" height="114" rx="2" fill="#64748B" />
          <rect x="20" y="34" width="14" height="6" rx="1" fill="#64748B" />
          {/* Shroud */}
          <rect x="34" y="42" width="220" height="90" rx="8" fill="#101D35" />
          <rect x="40" y="48" width="208" height="78" rx="6" fill="#1E293B" />
          {/* Amber stripe */}
          <rect x="44" y="50" width="200" height="3" rx="1.5" fill="#F59E0B" />
          {/* Left fan */}
          <circle cx="98" cy="88" r="31" fill="#0F172A" stroke="#334155" strokeWidth="2.5" />
          <circle cx="98" cy="88" r="9" fill="#334155" />
          <path d="M98 59 C112 64, 114 78, 98 88 C82 78, 84 64, 98 59Z" fill="#475569" opacity="0.65" />
          <path d="M126 98 C119 112, 105 113, 98 88 C113 84, 125 86, 126 98Z" fill="#475569" opacity="0.65" />
          <path d="M70 98 C72 85, 84 84, 98 88 C90 112, 76 112, 70 98Z" fill="#475569" opacity="0.65" />
          {/* Right fan */}
          <circle cx="190" cy="88" r="31" fill="#0F172A" stroke="#334155" strokeWidth="2.5" />
          <circle cx="190" cy="88" r="9" fill="#334155" />
          <path d="M190 59 C204 64, 206 78, 190 88 C174 78, 176 64, 190 59Z" fill="#475569" opacity="0.65" />
          <path d="M218 98 C211 112, 197 113, 190 88 C205 84, 217 86, 218 98Z" fill="#475569" opacity="0.65" />
          <path d="M162 98 C164 85, 176 84, 190 88 C182 112, 168 112, 162 98Z" fill="#475569" opacity="0.65" />
          {/* PCIe gold fingers */}
          <rect x="64" y="132" width="112" height="8" rx="1.5" fill="#D4A042" />
          <rect x="44" y="132" width="14" height="8" rx="1.5" fill="#D4A042" />
        </svg>
      )}

      {visualKey === 'nvme-ssd' && (
        <svg viewBox="0 0 280 180" className="relative h-full w-full max-w-[260px]" aria-hidden="true">
          <g transform="translate(26, 62) rotate(-5)">
            {/* PCB */}
            <rect x="0" y="0" width="224" height="58" rx="4" fill="#1E3A5F" />
            {/* Gold M.2 notch */}
            <rect x="216" y="6" width="12" height="46" rx="1.5" fill="#D4A042" />
            <rect x="216" y="18" width="14" height="6" fill="#EBEEF3" />
            {/* Controller & NAND chips */}
            <rect x="16" y="10" width="38" height="38" rx="3" fill="#0F172A" />
            <rect x="62" y="10" width="66" height="38" rx="3" fill="#0F172A" />
            <rect x="136" y="10" width="66" height="38" rx="3" fill="#0F172A" />
            {/* Label strip */}
            <rect x="52" y="12" width="142" height="34" rx="2.5" fill="#FFFFFF" />
            <rect x="52" y="12" width="14" height="34" rx="1" fill="#101D35" />
            <text x="74" y="28" fill="#101D35" fontSize="11" fontFamily="sans-serif" fontWeight="700">
              1TB NVMe M.2
            </text>
            <text x="74" y="40" fill="#64748B" fontSize="8.5" fontFamily="monospace">
              PCIe Gen3 x4 · 2280
            </text>
            <circle cx="8" cy="29" r="5" fill="#EBEEF3" />
          </g>
        </svg>
      )}

      {visualKey === 'gaming-headset' && (
        <svg viewBox="0 0 280 180" className="relative h-full w-full max-w-[260px]" aria-hidden="true">
          {/* Headband arc */}
          <path
            d="M84 102 C84 42, 196 42, 196 102"
            fill="none"
            stroke="#101D35"
            strokeWidth="12"
            strokeLinecap="round"
          />
          <path
            d="M96 64 C118 46, 162 46, 184 64"
            fill="none"
            stroke="#F59E0B"
            strokeWidth="3"
            strokeLinecap="round"
          />
          {/* Left earcup */}
          <rect x="66" y="84" width="32" height="58" rx="14" fill="#1E293B" />
          <rect x="88" y="88" width="14" height="50" rx="7" fill="#334155" />
          {/* Right earcup */}
          <rect x="182" y="84" width="32" height="58" rx="14" fill="#1E293B" />
          <rect x="178" y="88" width="14" height="50" rx="7" fill="#334155" />
          {/* Boom mic */}
          <path
            d="M80 132 C82 152, 108 156, 128 152"
            fill="none"
            stroke="#0F172A"
            strokeWidth="4.5"
            strokeLinecap="round"
          />
          <ellipse cx="132" cy="151" rx="7" ry="4.5" fill="#101D35" />
        </svg>
      )}

      {visualKey === 'usbc-charger' && (
        <svg viewBox="0 0 280 180" className="relative h-full w-full max-w-[260px]" aria-hidden="true">
          {/* Power brick */}
          <rect x="88" y="54" width="104" height="68" rx="12" fill="#101D35" />
          <rect x="92" y="58" width="96" height="60" rx="9" fill="#182949" />
          <circle cx="140" cy="88" r="16" fill="none" stroke="#334E7D" strokeWidth="2.5" />
          <text x="140" y="92" textAnchor="middle" fill="#F8FAFC" fontSize="11" fontFamily="monospace" fontWeight="600">
            65W
          </text>
          {/* AC cable left */}
          <path
            d="M88 88 C58 88, 56 130, 34 130"
            fill="none"
            stroke="#1E293B"
            strokeWidth="6"
            strokeLinecap="round"
          />
          {/* Type-C cable right */}
          <path
            d="M192 88 C218 88, 222 128, 244 128"
            fill="none"
            stroke="#1E293B"
            strokeWidth="5"
            strokeLinecap="round"
          />
          <rect x="236" y="122" width="18" height="12" rx="3" fill="#475569" />
          <rect x="254" y="125" width="7" height="6" rx="1" fill="#F59E0B" />
        </svg>
      )}
    </div>
  );
}

export default function ProductVisual({
  src,
  visualKey,
  alt,
  className = '',
  priority = false,
}: ProductVisualProps) {
  const [hasError, setHasError] = useState(false);

  if (src && !hasError) {
    return (
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        loading={priority ? 'eager' : 'lazy'}
        onError={() => setHasError(true)}
        className={`h-full w-full object-cover ${className}`}
      />
    );
  }

  if (visualKey) {
    return <HardwareSchematic visualKey={visualKey} />;
  }

  return (
    <div
      className="flex h-full w-full flex-col items-center justify-center gap-2 bg-surface-muted p-6 text-center text-slate-400"
      role="img"
      aria-label={alt}
    >
      <Package className="h-9 w-9 text-slate-400" strokeWidth={1.5} />
      <span className="max-w-[180px] text-xs font-medium text-slate-500">{alt}</span>
    </div>
  );
}
