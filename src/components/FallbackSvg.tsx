// Static isometric drawing shown when WebGL is unavailable.
const rhombus = (y: number) => `200,${y - 62} 320,${y} 200,${y + 62} 80,${y}`
const PLATES: [number, string][] = [
  [272, '#475569'],
  [200, '#38BDF8'],
  [128, '#0369A1'],
]

export default function FallbackSvg() {
  return (
    <svg className="fallback" viewBox="0 0 400 400" role="img" aria-label="Isometric drawing of three connected blueprint layers inside a cube">
      <polygon points="200,20 345,100 345,300 200,380 55,300 55,100" fill="none" stroke="#0369A1" strokeOpacity="0.35" />
      <polyline points="55,100 200,180 345,100" fill="none" stroke="#0369A1" strokeOpacity="0.2" />
      <line x1="200" y1="180" x2="200" y2="380" stroke="#0369A1" strokeOpacity="0.2" />
      {PLATES.map(([y, c]) => (
        <polygon key={y} points={rhombus(y)} fill="#FFFFFF" fillOpacity="0.75" stroke={c} strokeWidth="1.5" />
      ))}
      <g stroke="#38BDF8" strokeWidth="3" fill="none" strokeLinecap="square">
        <polyline points="150,262 150,236 190,236 190,210" />
        <polyline points="240,268 240,240 250,240 250,206" />
        <polyline points="160,190 160,164 210,164 210,138" />
        <polyline points="245,198 245,170 230,170 230,134" />
      </g>
      <polygon points="200,92 238,124 162,124" fill="#0369A1" fillOpacity="0.15" stroke="#0369A1" strokeWidth="1.5" />
    </svg>
  )
}
