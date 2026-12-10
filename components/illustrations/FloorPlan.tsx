/** Functional layout drawing for "House by the Field" (from the approved design). */
import type { Locale } from '@/lib/i18n';

export function HouseByTheFieldPlan({ locale }: { locale: Locale }) {
  const T = (pl: string, en: string) => (locale === 'pl' ? pl : en);
  return (
    <svg viewBox="0 0 640 440" role="img" aria-label={T('Rzut funkcjonalny kuchni, jadalni i salonu', 'Functional floor plan of the kitchen, dining and living area')}>
      <g fill="none" stroke="#2A2927">
        <rect x="20" y="20" width="600" height="400" strokeWidth="8" />
        <rect x="60" y="14" width="170" height="12" fill="#E4E0DA" stroke="none" />
        <line x1="60" y1="17" x2="230" y2="17" strokeWidth="1" />
        <line x1="60" y1="23" x2="230" y2="23" strokeWidth="1" />
        <rect x="290" y="14" width="110" height="12" fill="#E4E0DA" stroke="none" />
        <line x1="290" y1="17" x2="400" y2="17" strokeWidth="1" />
        <line x1="290" y1="23" x2="400" y2="23" strokeWidth="1" />
        <rect x="14" y="120" width="12" height="150" fill="#E4E0DA" stroke="none" />
        <line x1="17" y1="120" x2="17" y2="270" strokeWidth="1" />
        <line x1="23" y1="120" x2="23" y2="270" strokeWidth="1" />
        <rect x="470" y="414" width="80" height="12" fill="#E4E0DA" stroke="none" />
        <path d="M470 416 A80 80 0 0 1 550 336" strokeWidth="1" strokeDasharray="3 3" />
        <line x1="470" y1="416" x2="470" y2="336" strokeWidth="1.5" />
        <rect x="432" y="28" width="180" height="56" strokeWidth="1.5" />
        <rect x="556" y="84" width="56" height="230" strokeWidth="1.5" />
        <line x1="556" y1="160" x2="612" y2="160" strokeWidth="1" />
        <line x1="556" y1="236" x2="612" y2="236" strokeWidth="1" />
        <rect x="452" y="38" width="56" height="36" rx="4" strokeWidth="1" />
        <circle cx="560" cy="48" r="8" strokeWidth="1" />
        <circle cx="588" cy="48" r="8" strokeWidth="1" />
        <circle cx="560" cy="68" r="6" strokeWidth="1" />
        <circle cx="588" cy="68" r="6" strokeWidth="1" />
        <rect x="420" y="150" width="56" height="170" strokeWidth="1.5" />
        <rect x="240" y="170" width="140" height="74" rx="4" strokeWidth="1.5" />
        <rect x="252" y="150" width="28" height="16" strokeWidth="1" />
        <rect x="296" y="150" width="28" height="16" strokeWidth="1" />
        <rect x="340" y="150" width="28" height="16" strokeWidth="1" />
        <rect x="252" y="248" width="28" height="16" strokeWidth="1" />
        <rect x="296" y="248" width="28" height="16" strokeWidth="1" />
        <rect x="340" y="248" width="28" height="16" strokeWidth="1" />
        <rect x="44" y="290" width="200" height="110" strokeWidth="1" strokeDasharray="4 4" />
        <rect x="34" y="150" width="64" height="210" rx="6" strokeWidth="1.5" />
        <line x1="54" y1="150" x2="54" y2="360" strokeWidth="1" />
        <rect x="130" y="300" width="74" height="74" rx="37" strokeWidth="1" />
        <line x1="20" y1="436" x2="620" y2="436" strokeWidth="0.75" />
        <line x1="20" y1="430" x2="20" y2="440" strokeWidth="0.75" />
        <line x1="620" y1="430" x2="620" y2="440" strokeWidth="0.75" />
      </g>
      <g fill="#4F4B46" fontFamily="Quicksand, sans-serif" fontSize="11" fontWeight="600" letterSpacing="1.5">
        <text x="470" y="132">{T('KUCHNIA', 'KITCHEN')}</text>
        <text x="282" y="214">{T('JADALNIA', 'DINING')}</text>
        <text x="112" y="200">{T('SALON', 'LIVING')}</text>
        <text x="300" y="432" fontSize="9" letterSpacing="0.5">{T('[0,00 m]', '[0.00 m]')}</text>
      </g>
    </svg>
  );
}

export const drawings = { 'house-by-the-field': HouseByTheFieldPlan };
