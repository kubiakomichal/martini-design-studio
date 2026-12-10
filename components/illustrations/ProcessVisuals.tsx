import { Pic } from '../Pic';
import type { StageId } from '@/lib/process';
import type { Locale } from '@/lib/i18n';

/* Small visual shown in each collapsed stage row */
export function StageThumb({ id }: { id: StageId }) {
  switch (id) {
    case 'consultation':
      return (
        <span className="thumb" aria-hidden="true">
          <svg viewBox="0 0 240 120" preserveAspectRatio="xMidYMid slice">
            <g fill="none" stroke="#2A2927" strokeWidth="1.6" strokeLinecap="round">
              <path d="M30 20 L208 22 L206 100 L32 98 Z" />
              <path d="M120 21 L119 62 M119 74 L118 99 M32 58 L90 59" />
            </g>
            <g fill="#4F4B46" fontFamily="Quicksand, sans-serif" fontSize="9" fontWeight="600">
              <text x="54" y="44">4.20</text>
              <text x="150" y="60">5.80</text>
            </g>
          </svg>
        </span>
      );
    case 'layout':
      return (
        <span className="thumb" aria-hidden="true">
          <svg viewBox="0 0 240 120" preserveAspectRatio="xMidYMid slice">
            <g fill="none" stroke="#2A2927" strokeWidth="1.2">
              <rect x="20" y="20" width="60" height="80" strokeWidth="3" />
              <rect x="90" y="20" width="60" height="80" strokeWidth="3" />
              <rect x="160" y="20" width="60" height="80" strokeWidth="3" />
              <rect x="28" y="30" width="16" height="40" />
              <rect x="52" y="74" width="20" height="16" rx="2" />
              <rect x="98" y="78" width="44" height="14" />
              <rect x="110" y="36" width="20" height="20" rx="10" />
              <rect x="168" y="30" width="44" height="12" />
              <rect x="196" y="56" width="16" height="34" />
            </g>
          </svg>
        </span>
      );
    case 'modelling':
      return (
        <span className="thumb" aria-hidden="true">
          <Pic image={{ src: 'kitchen-open-plan', alt: '' }} decorative sizes="280px" reveal={false} as="span" style={{ height: '100%' }} />
        </span>
      );
    case 'materials':
      return (
        <span className="thumb swatches" aria-hidden="true">
          {['#9C7A58', '#ECE6DC', '#7B3F4E', '#B08D57', '#66673F'].map((c) => (
            <span key={c} style={{ background: c }} />
          ))}
        </span>
      );
    case 'documentation':
      return (
        <span className="thumb" aria-hidden="true">
          <Pic image={{ src: 'bathroom-attic', alt: '', position: '50% 40%' }} decorative sizes="280px" reveal={false} as="span" style={{ height: '100%' }} />
        </span>
      );
  }
}

/* Large visual shown when a stage is expanded */
export function StageVisual({ id, locale }: { id: StageId; locale: Locale }) {
  const T = (pl: string, en: string) => (locale === 'pl' ? pl : en);
  switch (id) {
    case 'consultation':
      return (
        <div className="stage-visual v-sketch">
          <div className="sheet">
            <svg viewBox="0 0 360 260" role="img" aria-label={T('Odręczny szkic rzutu z wymiarami', 'Hand-drawn floor plan sketch with measurements')}>
              <g fill="none" stroke="#2A2927" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20 24 L338 20 L340 236 L22 240 Z" />
                <path d="M182 22 L180 120 M180 150 L181 238" />
                <path d="M22 130 L120 128 M150 128 L180 129" />
                <path d="M150 128 A30 30 0 0 0 120 98" />
                <path d="M260 236 L260 206 A30 30 0 0 1 290 236" />
                <path d="M60 22 L120 21" strokeWidth="5" stroke="#EFEBE5" />
                <path d="M60 18 L120 17 M60 26 L120 25" strokeWidth="1" />
              </g>
              <g fill="#2A2927" fontFamily="Quicksand, sans-serif" fontSize="12" fontWeight="600">
                <text x="70" y="80">{T('sypialnia', 'bedroom')}</text>
                <text x="230" y="90">{T('salon + kuchnia', 'living + kitchen')}</text>
                <text x="60" y="190">{T('łazienka', 'bath')}</text>
                <text x="150" y="14" fontSize="11">9.60</text>
                <text x="300" y="130" fontSize="11">7.20</text>
              </g>
            </svg>
          </div>
          <div className="q" aria-label={T('Przykład ankiety', 'Questionnaire example')}>
            <p className="h">{T('Ankieta', 'Questionnaire')}</p>
            <p><span className="box on" />{T('Style, które lubisz', 'Styles you love')}</p>
            <p><span className="box on" />{T('Jak wyglądają Twoje poranki?', 'How do your mornings look?')}</p>
            <p><span className="box" />{T('Czy gotujesz codziennie?', 'Do you cook every day?')}</p>
            <p><span className="box" />{T('Meble, które chcesz zostawić', 'Furniture you want to keep')}</p>
            <p><span className="box" />{T('Wysokość, ogrzewanie, gniazdka', 'Ceiling height, heating, sockets')}</p>
          </div>
          <div className="inspo" aria-hidden="true">
            <Pic image={{ src: 'bathroom-brick', alt: '' }} decorative sizes="80px" reveal={false} />
            <Pic image={{ src: 'bathroom-attic', alt: '' }} decorative sizes="80px" reveal={false} />
            <div style={{ background: 'var(--accent-plum)' }} />
          </div>
          <div className="tape" aria-hidden="true" />
        </div>
      );
    case 'layout':
      return (
        <div className="stage-visual v-layouts">
          <figure>
            <svg viewBox="0 0 160 220" role="img" aria-label={T('Wariant układu A', 'Layout option A')}>
              <g fill="none" stroke="#2A2927" strokeWidth="1.3">
                <rect x="6" y="6" width="148" height="208" strokeWidth="5" />
                <line x1="6" y1="110" x2="90" y2="110" strokeWidth="3" />
                <rect x="14" y="14" width="80" height="22" />
                <rect x="112" y="14" width="34" height="70" />
                <rect x="30" y="56" width="60" height="34" rx="3" />
                <rect x="16" y="130" width="34" height="74" rx="4" />
                <rect x="76" y="150" width="60" height="44" strokeDasharray="3 3" />
              </g>
            </svg>
            <figcaption>{T('Wariant A — otwarta kuchnia', 'Option A — open kitchen')}</figcaption>
          </figure>
          <figure className="chosen">
            <svg viewBox="0 0 160 220" role="img" aria-label={T('Wariant układu B', 'Layout option B')}>
              <g fill="none" stroke="#2A2927" strokeWidth="1.3">
                <rect x="6" y="6" width="148" height="208" strokeWidth="5" />
                <line x1="70" y1="6" x2="70" y2="90" strokeWidth="3" />
                <rect x="14" y="14" width="22" height="70" />
                <rect x="96" y="14" width="50" height="22" />
                <rect x="96" y="56" width="16" height="50" />
                <rect x="40" y="120" width="70" height="34" rx="3" />
                <rect x="118" y="130" width="28" height="74" rx="4" />
                <circle cx="40" cy="186" r="18" />
              </g>
            </svg>
            <figcaption>{T('Wariant B — półwysep · wybrany', 'Option B — peninsula · chosen')}</figcaption>
          </figure>
          <figure>
            <svg viewBox="0 0 160 220" role="img" aria-label={T('Wariant układu C', 'Layout option C')}>
              <g fill="none" stroke="#2A2927" strokeWidth="1.3">
                <rect x="6" y="6" width="148" height="208" strokeWidth="5" />
                <line x1="6" y1="96" x2="154" y2="96" strokeWidth="3" strokeDasharray="40 30" />
                <rect x="14" y="14" width="132" height="20" />
                <rect x="50" y="50" width="60" height="28" rx="3" />
                <rect x="14" y="120" width="74" height="30" rx="4" />
                <rect x="110" y="120" width="36" height="84" />
              </g>
            </svg>
            <figcaption>{T('Wariant C — oddzielne strefy', 'Option C — divided zones')}</figcaption>
          </figure>
        </div>
      );
    case 'modelling':
      return (
        <div className="stage-visual v-3d">
          <Pic image={{ src: 'kitchen-open-plan', alt: T('Wizualizacja 3D kuchni i salonu', '3D visualization of the kitchen and living area') }} sizes="(max-width: 820px) 100vw, 56vw" reveal={false} style={{ position: 'absolute', inset: 0 }} />
          <div className="tabs" aria-hidden="true">
            <span>{T('Kuchnia', 'Kitchen')}</span>
            <span>{T('Salon', 'Living')}</span>
            <span>{T('Łazienka', 'Bathroom')}</span>
          </div>
          <div className="pano" aria-hidden="true">
            <span className="cond">360°</span>
            <small>PANORAMA</small>
          </div>
        </div>
      );
    case 'materials':
      return (
        <div className="stage-visual v-board" role="img" aria-label={T('Tablica materiałów: fornir dębowy, płytka ścienna, blat kwarcowy, cegła, szczotkowany mosiądz i kolory farb', 'Material board with oak veneer, wall tile, quartz worktop, brick, brushed brass and paint colours')}>
          <div style={{ gridColumn: 'span 2', gridRow: 'span 2' }}>
            <Pic image={{ src: 'kitchen-wall', alt: '', position: '62% 30%' }} decorative sizes="30vw" reveal={false} style={{ position: 'absolute', inset: 0 }} />
            <span className="tag">{T('Fornir dębowy', 'Oak veneer')}</span>
          </div>
          <div>
            <Pic image={{ src: 'bathroom-attic', alt: '', position: '70% 22%' }} decorative sizes="15vw" reveal={false} style={{ position: 'absolute', inset: 0 }} />
            <span className="tag">{T('Płytka ścienna', 'Wall tile')}</span>
          </div>
          <div style={{ background: '#ECE6DC' }}>
            <span style={{ position: 'absolute', left: 10, bottom: 10 }}>{T('Blat kwarcowy', 'Quartz worktop')}</span>
          </div>
          <div>
            <Pic image={{ src: 'bathroom-brick', alt: '', position: '15% 30%' }} decorative sizes="15vw" reveal={false} style={{ position: 'absolute', inset: 0 }} />
            <span className="tag">{T('Cegła', 'Brick')}</span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 6 }}>
            <span style={{ display: 'block', width: '62%', aspectRatio: '1', borderRadius: '50%', background: '#B08D57' }} />
            <span>{T('Szczotkowany mosiądz', 'Brushed brass')}</span>
          </div>
          <div className="chip" style={{ background: 'var(--accent-plum)', color: '#F1EAE6' }}>S 6030-R10B</div>
          <div className="chip" style={{ background: 'var(--accent-olive)', color: '#F1EFE6' }}>S 6020-G50Y</div>
          <div className="chip" style={{ background: '#D3C8B8' }}>{T('Len', 'Linen')}</div>
          <div className="chip" style={{ background: 'var(--accent-slate)', color: '#EEF0F2' }}>S 6010-R90B</div>
        </div>
      );
    case 'documentation':
      return (
        <div className="stage-visual v-docs">
          <Pic image={{ src: 'bathroom-attic', alt: T('Fotorealistyczna wizualizacja łazienki', 'Photorealistic bathroom visualization') }} sizes="(max-width: 820px) 100vw, 24vw" reveal={false} style={{ height: '100%' }} />
          <div className="sheet">
            <svg viewBox="0 0 400 300" role="img" aria-label={T('Projekt instalacji elektrycznej łazienki z oświetleniem, gniazdkami i włącznikami', 'Electrical plan of a bathroom with lights, sockets and switches')}>
              <g fill="none" stroke="#2A2927">
                <rect x="20" y="20" width="360" height="250" strokeWidth="6" />
                <rect x="40" y="200" width="170" height="60" strokeWidth="1.2" />
                <rect x="98" y="210" width="54" height="34" rx="4" strokeWidth="1" />
                <rect x="290" y="30" width="80" height="80" strokeWidth="1.2" />
                <line x1="290" y1="30" x2="370" y2="110" strokeWidth="0.8" />
                <path d="M380 160 L380 230" stroke="#F6F4F0" strokeWidth="8" />
                <path d="M380 230 A70 70 0 0 0 310 160" strokeWidth="1" strokeDasharray="3 3" />
              </g>
              <g fill="none" stroke="#7B3F4E" strokeWidth="1.4">
                <circle cx="125" cy="120" r="10" />
                <line x1="118" y1="113" x2="132" y2="127" />
                <line x1="132" y1="113" x2="118" y2="127" />
                <circle cx="235" cy="120" r="10" />
                <line x1="228" y1="113" x2="242" y2="127" />
                <line x1="242" y1="113" x2="228" y2="127" />
                <circle cx="70" cy="182" r="6" />
                <circle cx="180" cy="182" r="6" />
                <path d="M125 130 Q180 170 235 130" strokeDasharray="4 3" />
                <path d="M70 182 Q125 150 180 182" strokeDasharray="4 3" />
                <path d="M235 120 Q320 130 360 170" strokeDasharray="4 3" />
                <path d="M220 262 a8 8 0 0 1 16 0" />
                <line x1="228" y1="262" x2="228" y2="252" />
                <line x1="352" y1="172" x2="368" y2="172" />
                <circle cx="360" cy="172" r="3" fill="#7B3F4E" />
              </g>
              <g fill="#2A2927" fontFamily="Quicksand, sans-serif" fontSize="9" fontWeight="600">
                <text x="44" y="196">{T('kinkiety h 1,60', 'wall lights h 1.60')}</text>
                <text x="240" y="248">{T('gniazdo IP44', 'socket IP44')}</text>
                <text x="300" y="150">{T('włącznik h 1,10', 'switch h 1.10')}</text>
              </g>
            </svg>
            <div className="stamp">
              <span>{T('E-01 Instalacja elektryczna — Łazienka', 'E-01 Electrical plan — Bathroom')}</span>
              <span>1:50</span>
            </div>
          </div>
        </div>
      );
  }
}
