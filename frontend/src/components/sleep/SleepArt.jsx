/** Small animated scenes for sleep-sound cards, one per category. */

const W = 'rgba(255,255,255,'

function Moon({ x = 74, y = 18, r = 8 }) {
  return (
    <g>
      <circle cx={x} cy={y} r={r * 2.2} fill={`${W}0.06)`} />
      <circle cx={x} cy={y} r={r} fill="#FFF3D1" />
      <circle cx={x + r * 0.45} cy={y - r * 0.3} r={r * 0.85} fill="currentColor" opacity="0.9" />
    </g>
  )
}

function Stars({ pts = [[14, 12], [30, 6], [48, 16], [88, 34], [8, 30]] }) {
  return pts.map(([x, y], i) => (
    <circle key={i} cx={x} cy={y} r="0.9" fill="#fff">
      <animate attributeName="opacity" values="0.2;1;0.2" dur={`${2 + (i % 3)}s`} begin={`${i * 0.4}s`} repeatCount="indefinite" />
    </circle>
  ))
}

function Rain() {
  const drops = Array.from({ length: 14 }, (_, i) => ({ x: 8 + ((i * 37) % 88), d: 0.9 + (i % 4) * 0.2, b: (i * 0.23) % 1.2 }))
  return (
    <>
      <path d="M22 26 a10 10 0 0 1 18-8 a13 13 0 0 1 24 4 a9 9 0 0 1 2 18 H26 a9 9 0 0 1-4-14z" fill={`${W}0.85)`} />
      <path d="M58 16 a7 7 0 0 1 12-4 a9 9 0 0 1 16 4 a6 6 0 0 1 0 12 H62 a6 6 0 0 1-4-12z" fill={`${W}0.35)`} />
      {drops.map((p, i) => (
        <line key={i} x1={p.x} x2={p.x - 2} y1="0" y2="6" stroke={`${W}0.7)`} strokeWidth="1.2" strokeLinecap="round">
          <animateTransform attributeName="transform" type="translate" values="0 38; -4 84" dur={`${p.d}s`} begin={`${p.b}s`} repeatCount="indefinite" />
          <animate attributeName="opacity" values="0;1;0" dur={`${p.d}s`} begin={`${p.b}s`} repeatCount="indefinite" />
        </line>
      ))}
    </>
  )
}

function Ocean() {
  const wave = (y, o, dur, rev) => (
    <path d={`M-100 ${y} q12.5 -6 25 0 t25 0 t25 0 t25 0 t25 0 t25 0 t25 0 t25 0 V80 H-100z`} fill={`${W}${o})`}>
      <animateTransform attributeName="transform" type="translate" values={rev ? '0 0; 50 0; 0 0' : '0 0; 50 0'} dur={`${dur}s`} repeatCount="indefinite" />
    </path>
  )
  return (
    <>
      <Stars />
      <Moon />
      {wave(48, 0.18, 6)}
      {wave(56, 0.28, 4.5, true)}
      {wave(64, 0.4, 3.5)}
    </>
  )
}

function Forest() {
  const tree = (x, h, o) => (
    <g opacity={o}>
      <polygon
        points={[[0, 0], [0.28, 0.45], [0.18, 0.45], [0.34, 0.75], [0.22, 0.75], [0.38, 1], [-0.38, 1], [-0.22, 0.75], [-0.34, 0.75], [-0.18, 0.45], [-0.28, 0.45]]
          .map(([dx, dy]) => `${x + dx * h},${80 - h + dy * h}`)
          .join(' ')}
        fill="#fff"
      />
    </g>
  )
  return (
    <>
      <Stars pts={[[12, 10], [40, 6], [66, 14], [90, 8]]} />
      {[
        [22, 0.25],
        [46, 0.7],
      ].map(([y, d], i) => (
        <ellipse key={i} cx="50" cy={y + 30} rx="60" ry="3" fill={`${W}0.12)`}>
          <animateTransform attributeName="transform" type="translate" values="-6 0; 6 0; -6 0" dur={`${8 + i * 3}s`} begin={`${d}s`} repeatCount="indefinite" />
        </ellipse>
      ))}
      {tree(18, 44, 0.3)}
      {tree(78, 50, 0.3)}
      {tree(36, 58, 0.55)}
      {tree(62, 62, 0.55)}
      {tree(50, 46, 0.85)}
    </>
  )
}

function Noise({ warm }) {
  const n = 15
  return (
    <>
      <Stars pts={[[10, 8], [88, 12]]} />
      {Array.from({ length: n }, (_, i) => {
        const x = 12 + i * (76 / (n - 1))
        const base = warm ? 10 + Math.sin(i * 0.6) * 6 : 8 + ((i * 7) % 9)
        const peak = base + (warm ? 10 : 18)
        return (
          <rect key={i} x={x - 1.6} width="3.2" rx="1.6" fill={`${W}${warm ? 0.55 : 0.7})`} y={44 - base / 2} height={base}>
            <animate attributeName="height" values={`${base};${peak};${base}`} dur={`${warm ? 2.4 : 0.9 + (i % 4) * 0.15}s`} begin={`${i * 0.08}s`} repeatCount="indefinite" />
            <animate attributeName="y" values={`${44 - base / 2};${44 - peak / 2};${44 - base / 2}`} dur={`${warm ? 2.4 : 0.9 + (i % 4) * 0.15}s`} begin={`${i * 0.08}s`} repeatCount="indefinite" />
          </rect>
        )
      })}
    </>
  )
}

function River() {
  return (
    <>
      <Stars />
      <Moon x={30} y={18} />
      <path d="M0 46 Q30 38 52 44 T100 40 V80 H0z" fill={`${W}0.16)`} />
      <path d="M0 56 Q25 50 50 56 T100 52 V80 H0z" fill={`${W}0.28)`} />
      {[0, 1, 2].map((i) => (
        <line key={i} x1={24 + i * 22} x2={36 + i * 22} y1={62 + (i % 2) * 6} y2={62 + (i % 2) * 6} stroke={`${W}0.7)`} strokeWidth="1.2" strokeLinecap="round">
          <animate attributeName="opacity" values="0;0.9;0" dur="2.6s" begin={`${i * 0.8}s`} repeatCount="indefinite" />
          <animateTransform attributeName="transform" type="translate" values="-6 0; 6 0" dur="2.6s" begin={`${i * 0.8}s`} repeatCount="indefinite" />
        </line>
      ))}
    </>
  )
}

function Lighthouse() {
  return (
    <>
      <Stars pts={[[10, 10], [24, 4], [86, 8], [92, 28]]} />
      <g style={{ transformOrigin: '50px 24px' }}>
        <path d="M50 24 L100 12 V36z" fill={`${W}0.22)`}>
          <animateTransform attributeName="transform" type="rotate" values="-35 50 24; 35 50 24; -35 50 24" dur="5s" repeatCount="indefinite" />
        </path>
      </g>
      <path d="M45 30 L44 66 H56 L55 30z" fill={`${W}0.85)`} />
      <rect x="44.5" y="40" width="11" height="4" fill="currentColor" opacity="0.5" />
      <rect x="44" y="52" width="12" height="4" fill="currentColor" opacity="0.5" />
      <rect x="45" y="20" width="10" height="10" rx="1.5" fill="#FFE7A3" />
      <path d="M43 20 L50 13 L57 20z" fill={`${W}0.9)`} />
      <path d="M0 68 Q25 62 50 66 T100 64 V80 H0z" fill={`${W}0.3)`} />
    </>
  )
}

function Relax() {
  return (
    <>
      <Stars />
      <Moon x={78} y={14} r={6} />
      <g>
        <animateTransform attributeName="transform" type="translate" values="0 0; 0 -1.2; 0 0" dur="4s" repeatCount="indefinite" />
        <circle cx="26" cy="52" r="5" fill={`${W}0.9)`} />
        <path d="M32 50 Q52 44 74 50 Q76 55 72 56 H32z" fill={`${W}0.85)`} />
      </g>
      <rect x="16" y="57" width="68" height="4" rx="2" fill={`${W}0.35)`} />
      {[0, 1, 2].map((i) => (
        <text key={i} x={40 + i * 7} y={38 - i * 6} fontSize={4 + i} fill={`${W}0.8)`} fontWeight="700">
          z
          <animate attributeName="opacity" values="0;1;0" dur="3s" begin={`${i * 0.7}s`} repeatCount="indefinite" />
        </text>
      ))}
    </>
  )
}

function Breath() {
  return (
    <>
      {[0, 1, 2].map((i) => (
        <circle key={i} cx="50" cy="42" r="10" fill="none" stroke={`${W}0.5)`} strokeWidth="1.2">
          <animate attributeName="r" values="10;30" dur="4s" begin={`${i * 1.33}s`} repeatCount="indefinite" />
          <animate attributeName="opacity" values="0.9;0" dur="4s" begin={`${i * 1.33}s`} repeatCount="indefinite" />
        </circle>
      ))}
      <circle cx="50" cy="42" r="12" fill={`${W}0.85)`}>
        <animate attributeName="r" values="10;15;10" dur="8s" repeatCount="indefinite" />
      </circle>
    </>
  )
}

export function SleepArt({ category, sound, color, className = '' }) {
  let scene
  switch (category) {
    case 'rain': scene = <Rain />; break
    case 'ocean': scene = <Ocean />; break
    case 'forest': scene = <Forest />; break
    case 'noise': scene = <Noise warm={sound === 'brown'} />; break
    case 'nature': scene = <River />; break
    case 'stories': scene = <Lighthouse />; break
    case 'relax': scene = <Relax />; break
    case 'breath': scene = <Breath />; break
    default: scene = <Stars />
  }
  return (
    <svg viewBox="0 0 100 80" preserveAspectRatio="xMidYMid meet" className={className} style={{ color }} aria-hidden>
      {scene}
    </svg>
  )
}
