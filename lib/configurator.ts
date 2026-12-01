export type PartId = 'cover-plate' | 'ac-base' | 'drip-tray'
export type FinishId = 'galvanized' | 'gloss-white' | 'matte-black' | 'brushed-aluminum'

export interface PartProfile {
  id: PartId
  name: string
  /** mm */
  length: number
  width: number
  height: number
  weight: string
  material: string
  /** Visual-only flange height in scene units (1 unit = 100 mm) so low-profile parts stay readable. */
  flangeVisual: number
  ribs: { x: number; z: number; len: number; axis: 'x' | 'z' }[]
  louvers: { x: number; z: number; count: number; spacing: number }[]
  holes: { x: number; z: number; r: number }[]
  /** which edges fold up */
  flanges: ('front' | 'back' | 'left' | 'right')[]
}

export const parts: PartProfile[] = [
  {
    id: 'cover-plate',
    name: 'Compressor Cover Plate',
    length: 688,
    width: 197,
    height: 6,
    weight: '311 g',
    material: 'Galvanized steel',
    flangeVisual: 0.2,
    ribs: [
      { x: -1.6, z: 0, len: 2.2, axis: 'x' },
      { x: 1.3, z: -0.42, len: 2.4, axis: 'x' },
      { x: 1.3, z: 0.42, len: 2.4, axis: 'x' },
    ],
    louvers: [{ x: -2.7, z: 0, count: 5, spacing: 0.26 }],
    holes: [
      { x: -3.1, z: -0.7, r: 0.09 },
      { x: -3.1, z: 0.7, r: 0.09 },
      { x: 3.1, z: -0.7, r: 0.09 },
      { x: 3.1, z: 0.7, r: 0.09 },
      { x: 0, z: 0, r: 0.12 },
    ],
    flanges: ['front', 'back', 'left', 'right'],
  },
  {
    id: 'ac-base',
    name: 'AC Outdoor Base Chassis',
    length: 790,
    width: 317,
    height: 37,
    weight: '2,183 g',
    material: 'Galvanized steel',
    flangeVisual: 0.37,
    ribs: [
      { x: -1.5, z: -0.7, len: 2.0, axis: 'x' },
      { x: -1.5, z: 0.7, len: 2.0, axis: 'x' },
      { x: 1.2, z: 0, len: 1.5, axis: 'z' },
      { x: 2.4, z: 0, len: 1.5, axis: 'z' },
    ],
    louvers: [{ x: 0.3, z: 0, count: 6, spacing: 0.22 }],
    holes: [
      { x: -3.6, z: -1.3, r: 0.1 },
      { x: -3.6, z: 1.3, r: 0.1 },
      { x: 3.6, z: -1.3, r: 0.1 },
      { x: 3.6, z: 1.3, r: 0.1 },
      { x: 1.8, z: -0.9, r: 0.16 },
      { x: 1.8, z: 0.9, r: 0.16 },
    ],
    flanges: ['front', 'back', 'left', 'right'],
  },
  {
    id: 'drip-tray',
    name: 'Aluminum Defrost Drip Tray',
    length: 630,
    width: 100,
    height: 75,
    weight: '80 g',
    material: 'Aluminum alloy',
    flangeVisual: 0.6,
    ribs: [
      { x: -1.2, z: 0, len: 1.2, axis: 'x' },
      { x: 1.2, z: 0, len: 1.2, axis: 'x' },
    ],
    louvers: [],
    holes: [
      { x: 0, z: 0, r: 0.09 },
      { x: -2.8, z: 0, r: 0.07 },
      { x: 2.8, z: 0, r: 0.07 },
    ],
    flanges: ['front', 'back', 'left', 'right'],
  },
]

export interface FinishOption {
  id: FinishId
  label: string
  color: string
  metalness: number
  roughness: number
  swatch: string
}

export const finishes: FinishOption[] = [
  { id: 'galvanized', label: 'Galvanized Steel', color: '#b8c0c9', metalness: 0.85, roughness: 0.38, swatch: '#b8c0c9' },
  { id: 'gloss-white', label: 'High-Gloss White Coat', color: '#f4f6f8', metalness: 0.1, roughness: 0.18, swatch: '#f4f6f8' },
  { id: 'matte-black', label: 'Matte Black Powder Coat', color: '#1b1f27', metalness: 0.15, roughness: 0.72, swatch: '#1b1f27' },
  { id: 'brushed-aluminum', label: 'Brushed Aluminum', color: '#d3d8de', metalness: 0.95, roughness: 0.3, swatch: '#d3d8de' },
]

export const steps = [
  { id: 1, title: 'Coil Slitting & Blank Leveling', short: 'Slit & level', note: 'Flat galvanized or aluminum blank enters the line.' },
  { id: 2, title: '200T–630T Rib & Louver Stamping', short: 'Rib & louver', note: 'Structural ribs and cooling louvers are formed in the press.' },
  { id: 3, title: 'CNC Punching & Edge Hemming', short: 'Punch & hem', note: 'Mounting holes are punched and 90° flanges fold upward.' },
  { id: 4, title: 'Electrostatic Coating & OQC Sweep', short: 'Coat & inspect', note: 'Finish is applied, then an outgoing quality sweep inspects the part.' },
] as const

export const MIN_GAUGE = 0.3
export const MAX_GAUGE = 2.0
export const MOQ = '500 pcs'

export function pressFitment(gauge: number) {
  if (gauge <= 1.0) {
    return {
      line: '200T–315T High-Speed Line',
      tolerance: gauge <= 0.8 ? '±0.2 mm' : '±0.2–0.3 mm',
    }
  }
  return {
    line: '400T–630T Deep-Draw Line',
    tolerance: '±0.3 mm',
  }
}

export function getPart(id: PartId) {
  return parts.find((p) => p.id === id)!
}

export function getFinish(id: FinishId) {
  return finishes.find((f) => f.id === id)!
}

export function buildInquiryText(partId: PartId, gauge: number, finishId: FinishId) {
  const part = getPart(partId)
  const finish = getFinish(finishId)
  const fit = pressFitment(gauge)
  return [
    `Part profile: ${part.name} (${part.length} x ${part.width} x ${part.height} mm)`,
    `Sheet thickness: ${gauge.toFixed(1)} mm`,
    `Finish: ${finish.label}`,
    `Press fitment: ${fit.line}, tolerance ${fit.tolerance}`,
    `MOQ: ${MOQ}`,
  ].join('\n')
}
