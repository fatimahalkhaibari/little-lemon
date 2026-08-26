/**
 * Art — hand-crafted SVG illustrations for Little Lemon.
 *
 * Everything is drawn inline so the site is fully self-contained
 * (no external image assets), keeps a single consistent flat-editorial
 * style, and stays crisp at any resolution.
 */

/* ----------------------------------------------------------------------------
   Helpers
   -------------------------------------------------------------------------- */

// The classic lemon silhouette, centred on the origin.
const LEMON_PATH =
  'M0 -34 C 16 -30, 28 -12, 28 6 C 28 24, 17 40, 0 44 C -17 40, -28 24, -28 6 C -28 -12, -16 -30, 0 -34 Z';

// Eight spokes that divide a citrus slice into segments.
const SLICE_SPOKES = Array.from({ length: 8 }, (_, i) => {
  const angle = (i / 8) * Math.PI * 2 - Math.PI / 2;
  return { x2: Math.cos(angle) * 42, y2: Math.sin(angle) * 42 };
});

// A four-point sparkle / star, centred on the origin.
const SPARKLE = 'M0 -12 C 1 -4, 4 -1, 12 0 C 4 1, 1 4, 0 12 C -1 4, -4 1, -12 0 C -4 -1, -1 -4, 0 -12 Z';

/* ----------------------------------------------------------------------------
   LemonMark — brand mark used in the header & footer.
   -------------------------------------------------------------------------- */
export function LemonMark({ size = 30, className = '' }) {
  return (
    <svg
      viewBox="0 0 64 64"
      width={size}
      height={size}
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id="lm-body" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffd83d" />
          <stop offset="1" stopColor="#f6c900" />
        </linearGradient>
      </defs>
      <path d={LEMON_PATH} fill="url(#lm-body)" />
      <circle cx="0" cy="-35" r="4.5" fill="#f29470" />
      <path d="M-1 -40 C -8 -46, -16 -46, -20 -43" stroke="#f29470" strokeWidth="3" fill="none" strokeLinecap="round" />
      <path d="M-1 -40 C 1 -48, 8 -52, 16 -50 C 14 -42, 8 -38, -1 -40 Z" fill="#3f5c51" />
      <ellipse cx="-9" cy="-14" rx="4.6" ry="8" fill="#f7eab0" opacity="0.7" transform="rotate(-18 -9 -14)" />
    </svg>
  );
}

/* ----------------------------------------------------------------------------
   CitrusSlice — a cross-section of lemon, centred on the origin.
   -------------------------------------------------------------------------- */
export function CitrusSlice({ scale = 1, style }) {
  return (
    <g transform={`scale(${scale})`} style={style}>
      {/* rind */}
      <circle r="60" fill="#f6c900" />
      {/* pith */}
      <circle r="51" fill="#f7eab0" />
      {/* flesh */}
      <circle r="45" fill="#FFD93B" />
      {/* segment separators */}
      {SLICE_SPOKES.map((s, i) => (
        <line
          key={i}
          x1="0"
          y1="0"
          x2={s.x2}
          y2={s.y2}
          stroke="#f7eab0"
          strokeWidth="4.5"
          strokeLinecap="round"
        />
      ))}
      {/* rind highlight */}
      <path
        d="M -46 -18 A 58 58 0 0 1 -30 -44"
        fill="none"
        stroke="#ffd83d"
        strokeWidth="5"
        strokeLinecap="round"
        opacity="0.85"
      />
    </g>
  );
}

/* ----------------------------------------------------------------------------
   Sprig — a small herb sprig, centred roughly on its stem base.
   -------------------------------------------------------------------------- */
export function Sprig({ scale = 1, flip = false }) {
  return (
    <g transform={`scale(${flip ? -scale : scale}, ${scale})`}>
      <path
        d="M0 46 C -3 26, 3 10, 8 -30"
        stroke="#3f5c51"
        strokeWidth="5"
        fill="none"
        strokeLinecap="round"
      />
      <path
        d="M7 -6 C -22 -14, -30 -34, -14 -46 C -2 -36, 5 -22, 7 -6 Z"
        fill="#3f5c51"
      />
      <path
        d="M7 -22 C 38 -30, 42 -50, 26 -62 C 14 -52, 9 -38, 7 -22 Z"
        fill="#55705f"
      />
      <path
        d="M7 -44 C -14 -52, -18 -68, -5 -78 C 5 -68, 8 -56, 7 -44 Z"
        fill="#55705f"
      />
      <path
        d="M8 22 C -16 14, -22 -2, -8 -12 C 3 -3, 7 10, 8 22 Z"
        fill="#68826f"
      />
      <path
        d="M8 40 C 30 32, 36 18, 24 8 C 13 17, 9 28, 8 40 Z"
        fill="#3f5c51"
      />
    </g>
  );
}

/* ----------------------------------------------------------------------------
   HeroArt — the main composition: a citrus still-life on a dark plate.
   -------------------------------------------------------------------------- */
export function HeroArt() {
  return (
    <svg viewBox="0 0 520 560" role="img" aria-label="A citrus still life on a dark green plate">
      <defs>
        <radialGradient id="hero-glow" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#f6c900" stopOpacity="0.55" />
          <stop offset="0.55" stopColor="#f6c900" stopOpacity="0.16" />
          <stop offset="1" stopColor="#f6c900" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="hero-plate" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#1d3f36" />
          <stop offset="1" stopColor="#102b24" />
        </linearGradient>
        <linearGradient id="hero-lemon" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffd83d" />
          <stop offset="1" stopColor="#eab900" />
        </linearGradient>
      </defs>

      {/* ambient glow */}
      <circle cx="250" cy="300" r="250" fill="url(#hero-glow)" />

      {/* floor shadow */}
      <ellipse cx="252" cy="488" rx="190" ry="16" fill="#102b24" opacity="0.28" />

      {/* sprig peeking from behind the plate */}
      <g transform="translate(128 150) rotate(-24)">
        <Sprig scale={1.15} />
      </g>

      {/* the plate */}
      <circle cx="252" cy="310" r="180" fill="url(#hero-plate)" />
      <circle
        cx="252"
        cy="310"
        r="180"
        fill="none"
        stroke="#f6c900"
        strokeOpacity="0.18"
        strokeWidth="2"
        strokeDasharray="2 9"
        strokeLinecap="round"
      />
      <circle cx="252" cy="310" r="132" fill="#102b24" />
      <circle cx="252" cy="310" r="132" fill="none" stroke="#2b4a40" strokeWidth="2" />

      {/* large lemon */}
      <g transform="translate(214 268) rotate(-14) scale(1.12)">
        <path d={LEMON_PATH} fill="url(#hero-lemon)" />
        <circle cx="0" cy="-36" r="4" fill="#f29470" />
        <ellipse cx="-9" cy="-14" rx="5" ry="9" fill="#f7eab0" opacity="0.7" transform="rotate(-18 -9 -14)" />
      </g>

      {/* citrus slice */}
      <g transform="translate(348 258) rotate(6)">
        <CitrusSlice scale={1.15} />
      </g>

      {/* small lemon in front */}
      <g transform="translate(318 356) rotate(20) scale(0.82)">
        <path d={LEMON_PATH} fill="url(#hero-lemon)" />
        <ellipse cx="-9" cy="-12" rx="5" ry="9" fill="#f7eab0" opacity="0.7" transform="rotate(-18 -9 -12)" />
      </g>

      {/* floating accents */}
      <circle cx="62" cy="96" r="11" fill="#f6c900" />
      <circle cx="62" cy="96" r="4" fill="#102b24" opacity="0.35" />
      <circle cx="476" cy="428" r="9" fill="#f29470" />
      <circle cx="90" cy="452" r="7" fill="#3f5c51" />
      <path d={SPARKLE} fill="#f6c900" transform="translate(448 118) scale(1.15)" />
      <path d={SPARKLE} fill="#f29470" transform="translate(468 96) scale(0.7)" />
      <path d={SPARKLE} fill="#ffd83d" transform="translate(92 160) scale(0.7)" />
    </svg>
  );
}

/* ----------------------------------------------------------------------------
   AboutArt — a Mediterranean table spread (board, bread, oil, citrus).
   -------------------------------------------------------------------------- */
export function AboutArt() {
  return (
    <svg viewBox="0 0 520 440" role="img" aria-label="A wooden board with bread, olive oil and citrus">
      <defs>
        <linearGradient id="about-board" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#d3a86f" />
          <stop offset="1" stopColor="#b98553" />
        </linearGradient>
        <linearGradient id="about-bottle" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3f5c51" />
          <stop offset="1" stopColor="#3d5148" />
        </linearGradient>
      </defs>

      {/* soft backdrop */}
      <ellipse cx="260" cy="224" rx="230" ry="196" fill="#f0e8d8" opacity="0.7" />

      {/* sprig behind */}
      <g transform="translate(96 120) rotate(-36)">
        <Sprig scale={1.05} />
      </g>

      {/* wooden board */}
      <ellipse cx="260" cy="316" rx="196" ry="48" fill="url(#about-board)" />
      <ellipse cx="260" cy="310" rx="160" ry="34" fill="#D9B07E" />
      <path d="M120 306 Q 260 332 400 306" fill="none" stroke="#b5835a" strokeWidth="4" strokeLinecap="round" opacity="0.7" />
      <path d="M140 322 Q 260 342 385 322" fill="none" stroke="#b5835a" strokeWidth="3" strokeLinecap="round" opacity="0.5" />

      {/* baguette */}
      <g transform="translate(196 292) rotate(-14)">
        <rect x="-82" y="-24" width="164" height="48" rx="24" fill="#ecd2a0" />
        <rect x="-72" y="-14" width="130" height="26" rx="13" fill="#F0D2A4" />
        <line x1="-48" y1="-10" x2="-32" y2="10" stroke="#C99A6B" strokeWidth="5" strokeLinecap="round" />
        <line x1="-8" y1="-10" x2="8" y2="10" stroke="#C99A6B" strokeWidth="5" strokeLinecap="round" />
        <line x1="32" y1="-10" x2="48" y2="10" stroke="#C99A6B" strokeWidth="5" strokeLinecap="round" />
      </g>

      {/* olive oil bottle */}
      <g transform="translate(392 250)">
        <path d="M-8 -58 C -8 -66, 8 -66, 8 -58 L 10 -10 C 10 0, 22 10, 22 30 L 22 84 C 22 96, 10 104, 0 104 C -10 104, -22 96, -22 84 L -22 30 C -22 10, -10 0, -10 -10 Z" fill="url(#about-bottle)" />
        <rect x="-7" y="-70" width="14" height="14" rx="3" fill="#d19a5e" />
        <rect x="-12" y="30" width="24" height="26" rx="4" fill="#f7eab0" />
        <line x1="-7" y1="40" x2="7" y2="40" stroke="#C99A6B" strokeWidth="2" opacity="0.6" />
        <line x1="-7" y1="48" x2="7" y2="48" stroke="#C99A6B" strokeWidth="2" opacity="0.6" />
        <g transform="translate(0 -62) scale(0.55) rotate(-20)">
          <Sprig />
        </g>
      </g>

      {/* citrus slice */}
      <g transform="translate(120 258) rotate(-10)">
        <CitrusSlice scale={0.8} />
      </g>

      {/* olives */}
      <g fill="#233c34">
        <circle cx="232" cy="286" r="12" />
        <circle cx="262" cy="302" r="10" />
        <circle cx="244" cy="316" r="9" />
        <circle cx="232" cy="286" r="4" fill="#3f5c51" />
        <circle cx="262" cy="302" r="3" fill="#3f5c51" />
        <circle cx="244" cy="316" r="3" fill="#3f5c51" />
      </g>

      {/* floating accents */}
      <circle cx="424" cy="96" r="9" fill="#f6c900" />
      <path d={SPARKLE} fill="#f29470" transform="translate(80 100) scale(0.85)" />
      <path d={SPARKLE} fill="#f6c900" transform="translate(470 190) scale(0.7)" />
    </svg>
  );
}

/* ----------------------------------------------------------------------------
   Dish illustrations — used on the specials & menu cards.
   -------------------------------------------------------------------------- */
function DishShadow({ cy = 250 }) {
  return <ellipse cx="150" cy={cy} rx="104" ry="16" fill="#102b24" opacity="0.12" />;
}

export function DishGreekSalad() {
  return (
    <svg viewBox="0 0 300 300" role="img" aria-label="Greek salad">
      <DishShadow cy={258} />
      {/* bowl */}
      <path d="M40 168 C40 228 88 254 150 254 C212 254 260 228 260 168 Z" fill="#1d3f36" />
      <ellipse cx="150" cy="168" rx="110" ry="30" fill="#2b4a40" />
      <ellipse cx="150" cy="170" rx="102" ry="24" fill="#1d3f36" />
      {/* greens */}
      <ellipse cx="150" cy="146" rx="92" ry="36" fill="#3f5c51" />
      <ellipse cx="118" cy="140" rx="44" ry="22" fill="#55705f" transform="rotate(-18 118 140)" />
      <ellipse cx="186" cy="144" rx="40" ry="20" fill="#68826f" transform="rotate(14 186 144)" />
      <ellipse cx="150" cy="150" rx="34" ry="16" fill="#8FA393" />
      {/* tomato chunks */}
      <g>
        <circle cx="126" cy="138" r="17" fill="#e27050" />
        <circle cx="126" cy="138" r="6" fill="#f29470" />
        <circle cx="184" cy="142" r="15" fill="#e27050" />
        <circle cx="184" cy="142" r="5" fill="#f29470" />
        <circle cx="150" cy="128" r="13" fill="#e27050" />
      </g>
      {/* feta cubes */}
      <g fill="#fffdf6">
        <rect x="140" y="148" width="22" height="17" rx="6" />
        <rect x="160" y="132" width="19" height="15" rx="6" />
        <rect x="120" y="160" width="18" height="14" rx="6" />
      </g>
      {/* olives */}
      <g fill="#233c34">
        <circle cx="160" cy="162" r="10" />
        <circle cx="132" cy="150" r="8" />
        <circle cx="160" cy="162" r="3" fill="#3f5c51" />
        <circle cx="132" cy="150" r="2.5" fill="#3f5c51" />
      </g>
      {/* mint leaf on top */}
      <path d="M150 118 C 138 104, 142 92, 156 88 C 160 102, 158 112, 150 118 Z" fill="#3f5c51" />
      <path d="M150 118 C 160 106, 170 108, 174 120 C 162 124, 154 124, 150 118 Z" fill="#55705f" />
    </svg>
  );
}

export function DishBruchetta() {
  return (
    <svg viewBox="0 0 300 300" role="img" aria-label="Bruschetta with tomato and basil">
      <DishShadow cy={248} />
      {/* bread slice */}
      <ellipse cx="150" cy="200" rx="102" ry="58" fill="#ecd2a0" />
      <ellipse cx="150" cy="194" rx="86" ry="44" fill="#f6e2bb" />
      {/* crust edge highlight */}
      <path d="M60 190 A 88 44 0 0 1 240 190" fill="none" stroke="#d19a5e" strokeWidth="6" strokeLinecap="round" opacity="0.6" />
      {/* tomato chunks */}
      <g>
        <rect x="116" y="136" width="40" height="34" rx="10" fill="#e27050" />
        <rect x="158" y="130" width="34" height="30" rx="10" fill="#d05a3f" />
        <circle cx="120" cy="176" r="13" fill="#e27050" />
      </g>
      <g fill="#f29470" opacity="0.8">
        <ellipse cx="130" cy="148" rx="6" ry="4" />
        <ellipse cx="172" cy="140" rx="5" ry="3.5" />
      </g>
      {/* basil leaves */}
      <path d="M146 128 C 132 116, 136 102, 150 98 C 156 112, 154 122, 146 128 Z" fill="#4E6B5C" />
      <path d="M150 128 C 164 116, 178 120, 180 134 C 166 138, 156 136, 150 128 Z" fill="#3f5c51" />
      <path d="M128 158 C 116 150, 116 138, 128 132 C 134 144, 132 152, 128 158 Z" fill="#55705f" />
      {/* olive oil drizzle */}
      <path d="M120 168 C 140 180, 170 174, 186 164" fill="none" stroke="#ffd83d" strokeWidth="5" strokeLinecap="round" opacity="0.85" />
      {/* pepper specks */}
      <g fill="#5a4632">
        <circle cx="140" cy="166" r="2" />
        <circle cx="158" cy="160" r="2.2" />
        <circle cx="172" cy="168" r="1.8" />
        <circle cx="146" cy="176" r="1.7" />
      </g>
    </svg>
  );
}

export function DishLemonDessert() {
  return (
    <svg viewBox="0 0 300 300" role="img" aria-label="Lemon dessert">
      <DishShadow cy={240} />
      {/* plate */}
      <ellipse cx="150" cy="212" rx="104" ry="26" fill="#f7eab0" />
      <ellipse cx="150" cy="208" rx="92" ry="20" fill="#faf0cd" />
      {/* tart wedge */}
      <path d="M150 148 L 98 104 A 64 64 0 0 1 202 104 Z" fill="#f6c900" />
      {/* crust on the two straight edges */}
      <path d="M150 148 L 98 104 L 106 112 L 150 152 Z" fill="#d19a5e" />
      <path d="M150 148 L 202 104 L 194 112 L 150 152 Z" fill="#c48c46" />
      {/* meringue drizzle */}
      <path d="M120 112 Q 130 100 142 110 T 168 108 T 192 114" fill="none" stroke="#FFFDF5" strokeWidth="7" strokeLinecap="round" />
      {/* mint garnish */}
      <path d="M186 92 C 176 82, 180 70, 192 68 C 198 80, 196 88, 186 92 Z" fill="#4E6B5C" />
      <path d="M186 92 C 198 82, 206 88, 204 98 C 194 98, 188 96, 186 92 Z" fill="#3f5c51" />
      {/* crumb dots */}
      <g fill="#c48c46">
        <circle cx="132" cy="152" r="2.4" />
        <circle cx="152" cy="162" r="2" />
        <circle cx="170" cy="150" r="2.4" />
      </g>
    </svg>
  );
}

/* ----------------------------------------------------------------------------
   ConfirmedArt — success badge for the booking confirmation page.
   -------------------------------------------------------------------------- */
export function ConfirmedArt() {
  return (
    <svg viewBox="0 0 200 200" role="img" aria-label="Booking confirmed">
      <defs>
        <radialGradient id="cf-glow" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#f6c900" stopOpacity="0.4" />
          <stop offset="1" stopColor="#f6c900" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="100" cy="100" r="96" fill="url(#cf-glow)" />
      <circle cx="100" cy="100" r="78" fill="#1d3f36" />
      <circle cx="100" cy="100" r="78" fill="none" stroke="#f6c900" strokeOpacity="0.25" strokeWidth="2" strokeDasharray="2 8" strokeLinecap="round" />
      <path d="M 68 102 L 90 124 L 134 78" fill="none" stroke="#f6c900" strokeWidth="16" strokeLinecap="round" strokeLinejoin="round" />
      <g transform="translate(146 46) scale(0.55)">
        <CitrusSlice />
      </g>
      <path d={SPARKLE} fill="#ffd83d" transform="translate(48 58) scale(0.8)" />
      <path d={SPARKLE} fill="#f29470" transform="translate(162 96) scale(0.55)" />
    </svg>
  );
}

/* ----------------------------------------------------------------------------
   Icons — small UI glyphs used across buttons & fields.
   -------------------------------------------------------------------------- */
export function ArrowIcon() {
  return (
    <svg className="arrow" width="17" height="17" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d="M4 12h15m0 0-6-6m6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function ErrorIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" strokeWidth="2.2" />
      <path d="M12 7.5v5.5M12 16.6v.1" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  );
}

export function StarIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path
        d="m12 2 2.9 6.26 6.9.6-5.2 4.6 1.55 6.74L12 16.6 5.85 20.2 7.4 13.46 2.2 8.86l6.9-.6L12 2Z"
        fill="currentColor"
      />
    </svg>
  );
}
