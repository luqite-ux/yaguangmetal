import type { PartProfile } from '@/lib/configurator'

interface BlueprintPreviewProps {
  part: PartProfile
  gauge: number
  label?: string
}

export function BlueprintPreview({ part, gauge, label }: BlueprintPreviewProps) {
  const W = 800
  const H = 460
  const planMaxW = 600
  const planMaxH = 190
  const scale = Math.min(planMaxW / part.length, planMaxH / part.width)
  const pw = part.length * scale
  const ph = part.width * scale
  const x0 = (W - pw) / 2
  const y0 = 90
  const u = scale * 100 // scene unit (100 mm) to px

  const sideH = Math.max(14, Math.min(70, part.height * scale * 1.1))
  const sideY = y0 + ph + 90
  const flange = Math.max(2, Math.min(5, gauge * 2.4))

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label={`Blueprint of ${part.name}, ${part.length} by ${part.width} by ${part.height} millimetres, ${gauge.toFixed(1)} millimetre sheet`}
      className="h-full w-full"
    >
      <g stroke="#e2e8f0" strokeWidth="1">
        <line x1="40" y1="40" x2={W - 40} y2="40" />
        <line x1="40" y1={H - 40} x2={W - 40} y2={H - 40} />
      </g>
      <text x="40" y="30" fontFamily="var(--font-geist-mono), monospace" fontSize="11" letterSpacing="1.5" fill="#475569">
        {(label ?? 'PLAN VIEW').toUpperCase()} · {part.name.toUpperCase()}
      </text>

      <rect x={x0} y={y0} width={pw} height={ph} fill="#ffffff" stroke="#0f172a" strokeWidth="1.6" />
      <rect x={x0 + 6} y={y0 + 6} width={pw - 12} height={ph - 12} fill="none" stroke="#94a3b8" strokeWidth="1" strokeDasharray="4 4" />

      {part.ribs.map((r, i) => {
        const cx = x0 + pw / 2 + r.x * u
        const cy = y0 + ph / 2 + r.z * u
        const len = r.len * u
        return r.axis === 'x' ? (
          <rect key={`r${i}`} x={cx - len / 2} y={cy - 4} width={len} height={8} rx={4} fill="#f1f5f9" stroke="#475569" strokeWidth="1" />
        ) : (
          <rect key={`r${i}`} x={cx - 4} y={cy - len / 2} width={8} height={len} rx={4} fill="#f1f5f9" stroke="#475569" strokeWidth="1" />
        )
      })}

      {part.louvers.map((c, ci) =>
        Array.from({ length: c.count }).map((_, i) => {
          const off = (i - (c.count - 1) / 2) * c.spacing * u
          const cx = x0 + pw / 2 + c.x * u + off
          const cy = y0 + ph / 2 + c.z * u
          const len = Math.min(ph * 0.6, 1.2 * u)
          return <line key={`l${ci}-${i}`} x1={cx} y1={cy - len / 2} x2={cx} y2={cy + len / 2} stroke="#475569" strokeWidth="2" strokeLinecap="round" />
        }),
      )}

      {part.holes.map((h, i) => (
        <circle key={`h${i}`} cx={x0 + pw / 2 + h.x * u} cy={y0 + ph / 2 + h.z * u} r={Math.max(2.5, h.r * u)} fill="#ffffff" stroke="#dc1e1e" strokeWidth="1.4" />
      ))}

      <g stroke="#475569" strokeWidth="1" fill="#475569" fontFamily="var(--font-geist-mono), monospace" fontSize="12">
        <line x1={x0} y1={y0 - 22} x2={x0 + pw} y2={y0 - 22} />
        <line x1={x0} y1={y0 - 28} x2={x0} y2={y0 - 16} />
        <line x1={x0 + pw} y1={y0 - 28} x2={x0 + pw} y2={y0 - 16} />
        <text x={W / 2} y={y0 - 30} textAnchor="middle" stroke="none">
          {part.length} mm
        </text>
        <line x1={x0 + pw + 22} y1={y0} x2={x0 + pw + 22} y2={y0 + ph} />
        <line x1={x0 + pw + 16} y1={y0} x2={x0 + pw + 28} y2={y0} />
        <line x1={x0 + pw + 16} y1={y0 + ph} x2={x0 + pw + 28} y2={y0 + ph} />
        <text x={x0 + pw + 34} y={y0 + ph / 2 + 4} stroke="none">
          {part.width} mm
        </text>
      </g>

      <g fontFamily="var(--font-geist-mono), monospace" fontSize="12" fill="#475569">
        <text x="40" y={sideY - 18} fontSize="11" letterSpacing="1.5">
          SECTION A–A
        </text>
        <path
          d={`M ${x0} ${sideY - sideH} L ${x0} ${sideY} L ${x0 + pw} ${sideY} L ${x0 + pw} ${sideY - sideH}`}
          fill="none"
          stroke="#0f172a"
          strokeWidth={flange}
          strokeLinejoin="round"
        />
        <line x1={x0 + pw + 22} y1={sideY - sideH} x2={x0 + pw + 22} y2={sideY} stroke="#475569" />
        <text x={x0 + pw + 34} y={sideY - sideH / 2 + 4}>
          {part.height} mm
        </text>
        <text x={x0} y={sideY + 32}>
          t = {gauge.toFixed(1)} mm
        </text>
      </g>
    </svg>
  )
}
