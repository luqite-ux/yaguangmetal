export type SeriesId = 'refrigerator' | 'ac-hvac' | 'furniture' | 'aluminum'
export type MaterialClass = 'steel' | 'aluminum'

export interface Series {
  id: SeriesId
  title: string
  short: string
  blurb: string
  material: string
  process: string
  image?: string
}

export interface Product {
  slug: string
  name: string
  series: SeriesId
  material: MaterialClass
  /** length x width x height in cm, exactly as supplied */
  dimsCm: [number, number, number]
  weightG: number
  tolerance?: string
  tube?: string
  image?: string
  /** Zoom into the right side of the photo to keep a non-English shop-floor marking out of frame. */
  imageCropRight?: boolean
  configuratorPart?: 'cover-plate' | 'ac-base' | 'drip-tray'
}

export const series: Series[] = [
  {
    id: 'refrigerator',
    title: 'Refrigerator Stamped Assemblies',
    short: 'Refrigerator',
    blurb:
      'Backplates, chassis, beams, door shells and compressor covers stamped and assembled for refrigerator OEM lines.',
    material: 'Galvanized & cold-rolled steel',
    process: 'Press stamping, rib forming, CNC punching, assembly',
    image: '/images/products/ref-backplate.jpg',
  },
  {
    id: 'ac-hvac',
    title: 'AC & HVAC Components',
    short: 'AC & HVAC',
    blurb:
      'Outdoor base chassis, control box housings, air-duct partitions and condenser end plates for air-conditioning platforms.',
    material: 'Galvanized & cold-rolled steel',
    process: 'Press stamping, perforation, riveting, assembly',
    image: '/images/products/ac-chassis.jpg',
  },
  {
    id: 'furniture',
    title: 'Tubular Steel Furniture Frames',
    short: 'Furniture frames',
    blurb:
      'Cold-rolled steel tube frames for indoor-outdoor seating, formed and finished in our powder-coating workshop.',
    material: 'Cold-rolled steel tube, 1.2–2.0 mm wall',
    process: 'Tube forming, welding, powder coating',
    image: '/images/products/furniture-frame.jpg',
  },
  {
    id: 'aluminum',
    title: 'Aluminum Refrigeration Components',
    short: 'Aluminum parts',
    blurb:
      'Lightweight formed aluminum parts for refrigeration systems, such as defrost drip trays.',
    material: 'Aluminum alloy',
    process: 'Sheet forming, punching',
    image: '/images/products/alu-drip-tray.jpg',
  },
]

export const products: Product[] = [
  // Refrigerator Stamped Assemblies (10)
  {
    slug: 'rear-backplate-assembly',
    name: 'Rear Backplate Assembly',
    series: 'refrigerator',
    material: 'steel',
    dimsCm: [152.2, 68.9, 4.5],
    weightG: 3000,
    image: '/images/products/ref-backplate.jpg',
  },
  {
    slug: 'bottom-steel-plate-assembly',
    name: 'Bottom Steel Plate Assembly',
    series: 'refrigerator',
    material: 'steel',
    dimsCm: [90.3, 23.9, 65.2],
    weightG: 3000,
  },
  {
    slug: 'refrigerator-chassis-assembly',
    name: 'Refrigerator Chassis Assembly',
    series: 'refrigerator',
    material: 'steel',
    dimsCm: [89.5, 20.0, 3.5],
    weightG: 2100,
    image: '/images/products/ref-chassis.jpg',
  },
  {
    slug: 'stamped-reinforcing-bracket',
    name: 'Stamped Reinforcing Bracket',
    series: 'refrigerator',
    material: 'steel',
    dimsCm: [56.0, 7.0, 2.0],
    weightG: 430,
  },
  {
    slug: 'lower-beam',
    name: 'Lower Beam',
    series: 'refrigerator',
    material: 'steel',
    dimsCm: [90.2, 11.9, 4.7],
    weightG: 1389,
  },
  {
    slug: 'door-vertical-mullion-beam',
    name: 'Door Vertical Mullion Beam',
    series: 'refrigerator',
    material: 'steel',
    dimsCm: [91.4, 4.0, 1.1],
    weightG: 430,
  },
  {
    slug: 'outer-door-shell-panel',
    name: 'Outer Door Shell Panel',
    series: 'refrigerator',
    material: 'steel',
    dimsCm: [62.6, 54.7, 2.8],
    weightG: 2368,
    image: '/images/products/ref-door-shell.jpg',
  },
  {
    slug: 'upper-front-beam',
    name: 'Upper Front Beam',
    series: 'refrigerator',
    material: 'steel',
    dimsCm: [88.3, 6.2, 4.9],
    weightG: 1045,
  },
  {
    slug: 'middle-front-mullion-beam',
    name: 'Middle Front Mullion Beam',
    series: 'refrigerator',
    material: 'steel',
    dimsCm: [89.8, 6.6, 5.5],
    weightG: 1265,
  },
  {
    slug: 'compressor-cover-plate',
    name: 'Compressor Cover Plate',
    series: 'refrigerator',
    material: 'steel',
    dimsCm: [68.8, 19.7, 0.6],
    weightG: 311,
    configuratorPart: 'cover-plate',
  },
  // AC & HVAC Components (8)
  {
    slug: 'ac-outdoor-base-chassis-assembly',
    name: 'AC Outdoor Base Chassis Assembly',
    series: 'ac-hvac',
    material: 'steel',
    dimsCm: [79.0, 31.7, 3.7],
    weightG: 2183,
    image: '/images/products/ac-chassis.jpg',
    configuratorPart: 'ac-base',
  },
  {
    slug: 'ac-perforated-partition-enclosure',
    name: 'AC Perforated Partition & Enclosure',
    series: 'ac-hvac',
    material: 'steel',
    dimsCm: [32.5, 23.0, 9.5],
    weightG: 590,
  },
  {
    slug: 'ac-control-box-housing',
    name: 'AC Control Box Housing',
    series: 'ac-hvac',
    material: 'steel',
    dimsCm: [33.0, 24.5, 10.0],
    weightG: 600,
    image: '/images/products/ac-control-box.jpg',
  },
  {
    slug: 'ac-air-duct-partition-assembly',
    name: 'AC Air-Duct Partition Assembly',
    series: 'ac-hvac',
    material: 'steel',
    dimsCm: [52.5, 27.0, 43.0],
    weightG: 1670,
  },
  {
    slug: 'condenser-tube-sheet-end-plate',
    name: 'Condenser Tube-Sheet End Plate',
    series: 'ac-hvac',
    material: 'steel',
    dimsCm: [30.5, 8.5, 1.0],
    weightG: 140,
    tolerance: '±0.2 mm',
  },
  {
    slug: 'sealed-control-box-housing',
    name: 'Sealed Control Box Housing',
    series: 'ac-hvac',
    material: 'steel',
    dimsCm: [19.6, 10.3, 9.5],
    weightG: 244,
  },
  {
    slug: 'integrated-riveted-partition-shroud',
    name: 'Integrated Riveted Partition Shroud',
    series: 'ac-hvac',
    material: 'steel',
    dimsCm: [50.8, 23.2, 12.6],
    weightG: 545,
  },
  {
    slug: 'exhaust-hood-top-cover-plate',
    name: 'Exhaust Hood & Top Cover Plate',
    series: 'ac-hvac',
    material: 'steel',
    dimsCm: [80.0, 25.8, 2.9],
    weightG: 1270,
  },
  // Tubular Steel Furniture Frames (1)
  {
    slug: 'indoor-outdoor-steel-chair-frame',
    name: 'Indoor-Outdoor Cold-Rolled Steel Chair Frame',
    series: 'furniture',
    material: 'steel',
    dimsCm: [43.0, 37.0, 73.0],
    weightG: 3201,
    tube: '1.2–2.0 mm',
    image: '/images/products/furniture-frame.jpg',
  },
  // Aluminum Refrigeration Components (1)
  {
    slug: 'aluminum-defrost-drip-tray',
    name: 'Aluminum Defrost Drip Tray',
    series: 'aluminum',
    material: 'aluminum',
    dimsCm: [63.0, 10.0, 7.5],
    weightG: 80,
    image: '/images/products/alu-drip-tray.jpg',
    configuratorPart: 'drip-tray',
  },
]

export const materialLabels: Record<MaterialClass, string> = {
  steel: 'Galvanized & Cold-Rolled Steel',
  aluminum: 'Aluminum Alloy',
}

export function getProduct(slug: string) {
  return products.find((p) => p.slug === slug)
}

export function getSeries(id: SeriesId) {
  return series.find((s) => s.id === id)!
}

export function productsInSeries(id: SeriesId) {
  return products.filter((p) => p.series === id)
}

export function formatDimsCm(p: Product) {
  return p.dimsCm.map((n) => n.toFixed(1)).join(' x ') + ' cm'
}

export function formatDimsMm(p: Product) {
  return p.dimsCm.map((n) => Math.round(n * 10)).join(' x ') + ' mm'
}

export function formatWeight(g: number) {
  return `${g.toLocaleString('en-US')} g`
}
