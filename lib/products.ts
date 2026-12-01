import { r2Url } from '@/lib/media-r2'

export type SeriesId = 'refrigerator' | 'ac-hvac' | 'furniture' | 'aluminum'
export type MaterialClass = 'steel' | 'aluminum'

export interface Series {
  id: SeriesId
  categorySlug: string
  title: string
  short: string
  blurb: string
  material: string
  process: string
  image: string
  count?: number
}

export interface Product {
  slug: string
  model?: string
  name: string
  series: SeriesId
  material: MaterialClass
  /** length x width x height in cm, supplied by customer specification sheet */
  dimsCm: [number, number, number]
  weightG: number
  tolerance?: string
  thickness?: string
  tube?: string
  finish?: string
  moq?: string
  overview?: string
  process?: string
  features?: string[]
  applications?: string[]
  advantages?: string[]
  specsMap?: Record<string, string>
  image: string
  images: string[]
  imageCropRight?: boolean
  configuratorPart?: 'cover-plate' | 'ac-base' | 'drip-tray'
}

export const CATEGORY_SLUG_TO_SERIES: Record<string, SeriesId> = {
  'refrigerator-stamped-assemblies': 'refrigerator',
  'ac-hvac-components': 'ac-hvac',
  'tubular-steel-furniture-frames': 'furniture',
  'aluminum-refrigeration-components': 'aluminum',
  refrigerator: 'refrigerator',
  'ac-hvac': 'ac-hvac',
  furniture: 'furniture',
  aluminum: 'aluminum',
}

export const series: Series[] = [
  {
    id: 'refrigerator',
    categorySlug: 'refrigerator-stamped-assemblies',
    title: 'Refrigerator Stamped Assemblies',
    short: 'Refrigerator',
    blurb:
      'Backplates, bottom plates, compressor chassis, beams, outer door shells, and reinforcing brackets stamped and finished for refrigerator OEM lines.',
    material: 'Galvanized & cold-rolled steel',
    process: 'Progressive press stamping, rib forming, CNC punching, powder coating',
    image: r2Url('products/rear-backplate-assembly-1.jpg'),
  },
  {
    id: 'ac-hvac',
    categorySlug: 'ac-hvac-components',
    title: 'AC & HVAC Components',
    short: 'AC & HVAC',
    blurb:
      'Outdoor base chassis, control box housings, perforated air-duct partitions, riveted shrouds, and condenser tube-sheet end plates.',
    material: 'Galvanized & cold-rolled steel',
    process: 'Deep-draw stamping, perforation, collaring, riveting & outdoor powder coating',
    image: r2Url('products/ac-outdoor-base-chassis-assembly-1.jpg'),
  },
  {
    id: 'furniture',
    categorySlug: 'tubular-steel-furniture-frames',
    title: 'Tubular Steel Furniture Frames',
    short: 'Furniture frames',
    blurb:
      'Cold-rolled steel tube chair support frames, rotary bent, robotically welded, and electrostatic powder-coated for indoor and outdoor seating.',
    material: 'Cold-rolled steel tube, 1.2–2.0 mm wall',
    process: 'CNC tube cutting, rotary bending, welding & electrostatic coating',
    image: r2Url('products/indoor-outdoor-steel-chair-frame-1.jpg'),
  },
  {
    id: 'aluminum',
    categorySlug: 'aluminum-refrigeration-components',
    title: 'Aluminum Refrigeration Components',
    short: 'Aluminum parts',
    blurb:
      'Deep-drawn lightweight aluminum alloy defrost drip trays and thermal panels formed with smooth condensate drainage channels.',
    material: 'Aluminum alloy',
    process: 'Deep-draw sheet forming, notch punching & edge folding',
    image: r2Url('products/aluminum-defrost-drip-tray-1.jpg'),
  },
]

export const products: Product[] = [
  {
    slug: 'rear-backplate-assembly',
    model: 'YG-REF-001',
    name: 'Rear Backplate Assembly',
    series: 'refrigerator',
    material: 'steel',
    dimsCm: [152.2, 68.9, 4.5],
    weightG: 3000,
    thickness: '0.3–1.2 mm',
    tolerance: '±0.3 mm',
    finish: 'Galvanized, brushed, or electrostatic powder coat',
    moq: '500 pcs',
    process: 'Progressive one-piece stamping, CNC punching & deburring',
    overview: 'Single-piece stamped rear compressor housing backplate with integrated stiffening ribs and airflow ducts for domestic frost-free refrigerators and commercial upright coolers.',
    features: ['One-piece die stamping without welded splices', 'Longitudinal stiffening ribs lift cabinet rigidity', 'Pre-punched snap tabs & nameplate bonding zone', 'Deburred louvers optimize compressor cooling airflow'],
    applications: ['Residential Frost-Free Refrigerators', 'Commercial Upright Display Coolers', 'Built-In Refrigeration Cabinets'],
    image: r2Url('products/rear-backplate-assembly-1.jpg'),
    images: [r2Url('products/rear-backplate-assembly-1.jpg'), r2Url('products/rear-backplate-assembly-2.jpg')],
  },
  {
    slug: 'bottom-steel-plate-assembly',
    model: 'YG-REF-002',
    name: 'Bottom Steel Plate Assembly',
    series: 'refrigerator',
    material: 'steel',
    dimsCm: [90.3, 23.9, 65.2],
    weightG: 3000,
    thickness: '0.27–1.5 mm',
    tolerance: '±0.3 mm',
    finish: 'Galvanized coating',
    moq: '500 pcs',
    process: 'Deep-draw one-piece stamping & peripheral flange forming',
    overview: 'Seamless deep-drawn inner base liner engineered to resist high-pressure PU foaming expansion while sealing thermal insulation boundaries.',
    features: ['Deep-drawn seamless cavity eliminates weld seams', 'Multi-rib reinforcement resists PU foam pressure', 'Hemmed edges lock tightly to foam core', 'Pre-pierced refrigerant tube pass-throughs'],
    applications: ['Home Refrigerators', 'Commercial Reach-In Chillers', 'Refrigeration Cabinet Liners'],
    image: r2Url('products/bottom-steel-plate-assembly-1.jpg'),
    images: [r2Url('products/bottom-steel-plate-assembly-1.jpg'), r2Url('products/bottom-steel-plate-assembly-2.jpg')],
  },
  {
    slug: 'refrigerator-chassis-assembly',
    model: 'YG-REF-003',
    name: 'Refrigerator Chassis Assembly',
    series: 'refrigerator',
    material: 'steel',
    dimsCm: [89.5, 20.0, 3.5],
    weightG: 2100,
    thickness: '0.5–1.2 mm',
    tolerance: '±0.3 mm',
    finish: 'Galvanized finish',
    moq: '500 pcs',
    process: 'One-piece die stamping, embossing & projection welding',
    overview: 'Heavy-duty lower support chassis engineered to carry compressor loads with integrated drain pan mounts and locating bosses.',
    features: ['Simultaneous embossing of mounting studs and tubing channels', 'Multi-rib load structure supports compressor assemblies', 'Rolled perimeter safety hems prevent abrasion'],
    applications: ['Household Frost-Free Refrigerators', 'Commercial Glass-Door Merchandisers'],
    image: r2Url('products/refrigerator-chassis-assembly-1.jpg'),
    images: [r2Url('products/refrigerator-chassis-assembly-1.jpg'), r2Url('products/refrigerator-chassis-assembly-2.jpg')],
  },
  {
    slug: 'stamped-reinforcing-bracket',
    model: 'YG-REF-004',
    name: 'Stamped Reinforcing Bracket',
    series: 'refrigerator',
    material: 'steel',
    dimsCm: [56.0, 7.0, 2.0],
    weightG: 430,
    thickness: '0.5–2.0 mm',
    tolerance: '±0.3 mm',
    finish: 'Galvanized finish',
    moq: '500 pcs',
    process: 'Precision progressive stamping & CNC hole piercing',
    overview: 'Long-span structural steel bracket stamped for rigid fastening across cabinet frames, doors, and electrical compartments.',
    features: ['Strict hole-to-hole datum accuracy via progressive dies', 'Flanged profile raises bending stiffness under load', 'Smooth chamfered edges for line installation'],
    applications: ['Residential Refrigerator Cabinets', 'Commercial Freezer Internal Bracing'],
    image: r2Url('products/stamped-reinforcing-bracket-1.jpg'),
    images: [r2Url('products/stamped-reinforcing-bracket-1.jpg'), r2Url('products/stamped-reinforcing-bracket-2.jpg')],
  },
  {
    slug: 'lower-beam',
    model: 'YG-REF-005',
    name: 'Lower Beam',
    series: 'refrigerator',
    material: 'steel',
    dimsCm: [90.2, 11.9, 4.7],
    weightG: 1389,
    thickness: '0.6–1.2 mm',
    tolerance: '±0.3 mm',
    finish: 'Black, White, Gray, or High-Gloss White powder coat',
    moq: '500 pcs',
    process: 'Roll-forming, die bending & electrostatic powder coating',
    overview: 'Cosmetic and structural lower front cross-beam shielding compressor bays while stiffening base cabinet framing.',
    features: ['One-piece bent beam with pre-pierced fastener slots', 'Oil-resistant electrostatic powder coat in OEM colors', 'Shields bottom compressor cavity cleanly'],
    applications: ['Domestic Refrigerators', 'Commercial Upright Displays'],
    image: r2Url('products/lower-beam-1.jpg'),
    images: [r2Url('products/lower-beam-1.jpg'), r2Url('products/lower-beam-2.jpg')],
  },
  {
    slug: 'door-vertical-mullion-beam',
    model: 'YG-REF-006',
    name: 'Door Vertical Mullion Beam',
    series: 'refrigerator',
    material: 'steel',
    dimsCm: [91.4, 4.0, 1.1],
    weightG: 430,
    thickness: '0.5–1.5 mm',
    tolerance: '±0.3 mm',
    finish: 'Black, White, Gray, High-Gloss White coat or galvanized',
    moq: '500 pcs',
    process: 'Precision roll-forming & progressive punching',
    overview: 'Straightness-controlled vertical structural mullion forming the backbone for multi-door and French-door refrigerator frames.',
    features: ['Continuous roll-forming holds strict 900 mm+ straightness', 'Prevents foaming cabinet wall deflection', 'Integrated locators mate cleanly with inner liners'],
    applications: ['Multi-Door Refrigerators', 'Commercial Glass-Door Merchandisers'],
    image: r2Url('products/door-vertical-mullion-beam-1.jpg'),
    images: [r2Url('products/door-vertical-mullion-beam-1.jpg'), r2Url('products/door-vertical-mullion-beam-2.jpg')],
  },
  {
    slug: 'outer-door-shell-panel',
    model: 'YG-REF-007',
    name: 'Outer Door Shell Panel',
    series: 'refrigerator',
    material: 'steel',
    dimsCm: [62.6, 54.7, 2.8],
    weightG: 2368,
    thickness: '0.35–1.5 mm',
    tolerance: '±0.3 mm',
    finish: 'Black, White, Gray, or High-Gloss White powder coat',
    moq: '500 pcs',
    process: 'Perimeter flange folding, corner notching & powder coating',
    overview: 'Cosmetic exterior stamped door shell engineered for tight four-corner latch engagement and flatness across automated door foaming.',
    features: ['Corner snap tabs lock cleanly into door liners', 'Rigid perimeter return flanges resist PU injection pressure', 'Architectural uniform powder coat finish'],
    applications: ['Home Refrigerators', 'Commercial Freezer & Refrigerator Doors'],
    image: r2Url('products/outer-door-shell-panel-1.jpg'),
    images: [r2Url('products/outer-door-shell-panel-1.jpg'), r2Url('products/outer-door-shell-panel-2.jpg')],
  },
  {
    slug: 'upper-front-beam',
    model: 'YG-REF-008',
    name: 'Upper Front Beam',
    series: 'refrigerator',
    material: 'steel',
    dimsCm: [88.3, 6.2, 4.9],
    weightG: 1045,
    thickness: '0.5–1.2 mm',
    tolerance: '±0.3 mm',
    finish: 'Black, White, Gray, or High-Gloss White powder coat',
    moq: '500 pcs',
    process: 'Progressive stamping, airflow louver punching & powder coating',
    overview: 'Upper front header beam integrating cold-air louvers, upper hinge stiffness, and finished front trim in a single stamped member.',
    features: ['Stamped ventilation slots guide airflow seamlessly', 'Reinforced flanges prevent wide-cabinet twist', 'Matching electrostatic coat options for OEM lines'],
    applications: ['Air-Cooled Residential Refrigerators', 'Commercial Display Coolers'],
    image: r2Url('products/upper-front-beam-1.jpg'),
    images: [r2Url('products/upper-front-beam-1.jpg'), r2Url('products/upper-front-beam-2.jpg')],
  },
  {
    slug: 'middle-front-mullion-beam',
    model: 'YG-REF-009',
    name: 'Middle Front Mullion Beam',
    series: 'refrigerator',
    material: 'steel',
    dimsCm: [89.8, 6.6, 5.5],
    weightG: 1265,
    thickness: '0.5–1.5 mm',
    tolerance: '±0.3 mm',
    finish: 'Black, White, Gray, High-Gloss White coat or galvanized',
    moq: '500 pcs',
    process: 'Roll-forming, CNC punching & electrostatic coating',
    overview: 'Horizontal central compartment mullion isolating cold airflow zones while reinforcing wide-span door gasket seating.',
    features: ['Rigid box-profile roll forming prevents center sag', 'Dedicated cold-air divider slots avoid thermal cross-flow', 'Precision datum tabs speed foaming line placement'],
    applications: ['Frost-Free Refrigerators', 'Dual-Zone Commercial Cabinets'],
    image: r2Url('products/middle-front-mullion-beam-1.jpg'),
    images: [r2Url('products/middle-front-mullion-beam-1.jpg'), r2Url('products/middle-front-mullion-beam-2.jpg')],
  },
  {
    slug: 'compressor-cover-plate',
    model: 'YG-REF-010',
    name: 'Compressor Cover Plate',
    series: 'refrigerator',
    material: 'steel',
    dimsCm: [68.8, 19.7, 0.6],
    weightG: 311,
    thickness: '0.35–1.2 mm',
    tolerance: '±0.3 mm',
    finish: 'Galvanized steel or optional powder coat',
    moq: '500 pcs',
    process: 'One-piece louver stamping, flange folding & deburring',
    overview: 'Ventilated rear compressor enclosure shield featuring stamped cooling louvers, protective folded rims, and quick-mount snap tabs.',
    features: ['Forming louvers speed convective compressor cooling', 'Folded perimeter hems boost panel rigidity safely', 'Custom louver patterns mapped to condenser heat output'],
    applications: ['Residential Refrigerators', 'Commercial Freezers & Chillers'],
    image: r2Url('products/compressor-cover-plate-1.jpg'),
    images: [r2Url('products/compressor-cover-plate-1.jpg'), r2Url('products/compressor-cover-plate-2.jpg')],
    configuratorPart: 'cover-plate',
  },
  {
    slug: 'ac-outdoor-base-chassis-assembly',
    model: 'YG-AC-011',
    name: 'AC Outdoor Base Chassis Assembly',
    series: 'ac-hvac',
    material: 'steel',
    dimsCm: [79.0, 31.7, 3.7],
    weightG: 2183,
    thickness: '0.5–1.5 mm',
    tolerance: '±0.3 mm',
    finish: 'Black, White, Gray, or High-Gloss White outdoor powder coat',
    moq: '500 pcs',
    process: 'Heavy deep-drawing, drainage stamping, welding & coating',
    overview: 'Deep-drawn outdoor AC condenser base pan with integrated drainage troughs, vibration-damping compressor studs, and salt-spray tested coating.',
    features: ['Contoured drainage channel prevents standing condensate rust', 'Precision-formed compressor mounting bosses isolate vibration', 'Salt-spray verified finishes withstand coastal installations'],
    applications: ['Split Residential Outdoor AC Units', 'Light Commercial VRF & Heat Pumps'],
    image: r2Url('products/ac-outdoor-base-chassis-assembly-1.jpg'),
    images: [r2Url('products/ac-outdoor-base-chassis-assembly-1.jpg'), r2Url('products/ac-outdoor-base-chassis-assembly-2.jpg')],
    configuratorPart: 'ac-base',
  },
  {
    slug: 'ac-perforated-partition-enclosure',
    model: 'YG-AC-012',
    name: 'AC Perforated Partition & Enclosure',
    series: 'ac-hvac',
    material: 'steel',
    dimsCm: [32.5, 23.0, 9.5],
    weightG: 590,
    thickness: '0.5–1.5 mm',
    tolerance: '±0.3 mm',
    finish: 'Galvanized steel',
    moq: '500 pcs',
    process: 'Progressive stamping, CNC perforation & folding',
    overview: 'Perforated sheet-metal AC baffle dividing blower and control PCB bays while supplying laminar ventilation cooling.',
    features: ['Uniform burr-free perforations prevent airflow whistle', 'Separates fan zone thermally and acoustically from PCB bay', 'Snap-in locators streamline assembly line drop-in'],
    applications: ['Wall-Mounted Split AC Units', 'Floor-Standing Commercial Air Conditioners'],
    image: r2Url('products/ac-perforated-partition-enclosure-1.jpg'),
    images: [r2Url('products/ac-perforated-partition-enclosure-1.jpg'), r2Url('products/ac-perforated-partition-enclosure-2.jpg')],
  },
  {
    slug: 'ac-control-box-housing',
    model: 'YG-AC-013',
    name: 'AC Control Box Housing',
    series: 'ac-hvac',
    material: 'steel',
    dimsCm: [33.0, 24.5, 10.0],
    weightG: 600,
    thickness: '0.5–1.5 mm',
    tolerance: '±0.3 mm',
    finish: 'Galvanized steel',
    moq: '500 pcs',
    process: 'Multi-stage stamping, bending & knockout piercing',
    overview: 'Sheet-metal electrical control box enclosure safeguarding inverter drives and terminal blocks with precision wire knockouts and vent louvers.',
    features: ['Shields electronics from condensate droplets and dust', 'Smooth-edged cable knockouts prevent harness abrasion', 'Tight flanged seam geometry meets OEM enclosure specs'],
    applications: ['Residential Inverter AC Units', 'Commercial HVAC Condensing Units'],
    image: r2Url('products/ac-control-box-housing-1.jpg'),
    images: [r2Url('products/ac-control-box-housing-1.jpg'), r2Url('products/ac-control-box-housing-2.jpg')],
  },
  {
    slug: 'ac-air-duct-partition-assembly',
    model: 'YG-AC-014',
    name: 'AC Air-Duct Partition Assembly',
    series: 'ac-hvac',
    material: 'steel',
    dimsCm: [52.5, 27.0, 43.0],
    weightG: 1670,
    thickness: '0.35–1.5 mm',
    tolerance: '±0.3 mm',
    finish: 'Galvanized steel',
    moq: '500 pcs',
    process: 'Deep stamping, rib embossing & piercing',
    overview: 'Vertical AC divider baffle wall separating condenser fan shrouds from compressor chambers to optimize static pressure and damp vibration.',
    features: ['Embossed ribs prevent oil-canning fan vibration noise', 'Zero-bypass divider profile maximizes coil airflow', 'Self-aligning datum tabs accelerate cabinet assembly'],
    applications: ['High-Capacity Outdoor AC Units', 'Commercial Packaged Heat Pumps'],
    image: r2Url('products/ac-air-duct-partition-assembly-1.jpg'),
    images: [r2Url('products/ac-air-duct-partition-assembly-1.jpg'), r2Url('products/ac-air-duct-partition-assembly-2.jpg')],
  },
  {
    slug: 'condenser-tube-sheet-end-plate',
    model: 'YG-AC-015',
    name: 'Condenser Tube-Sheet End Plate',
    series: 'ac-hvac',
    material: 'steel',
    dimsCm: [30.5, 8.5, 1.0],
    weightG: 140,
    thickness: '0.5–1.2 mm',
    tolerance: '±0.2 mm',
    finish: 'Galvanized steel',
    moq: '500 pcs',
    process: 'High-precision collaring die stamping & flange forming',
    overview: 'Tight-tolerance (±0.2 mm) collared end plate supporting copper hairpin tubes and louvered fins across AC condensers and heat pumps.',
    features: ['±0.2 mm collar concentricity supports automated tube insertion', 'Burr-free flared collars protect thin-wall copper tubes during expansion', 'Stiff outer channel holds coil squareness during brazing'],
    applications: ['AC Condenser Coils', 'Heat-Pump Evaporators & Heat Exchangers'],
    image: r2Url('products/condenser-tube-sheet-end-plate-1.jpg'),
    images: [r2Url('products/condenser-tube-sheet-end-plate-1.jpg'), r2Url('products/condenser-tube-sheet-end-plate-2.jpg')],
  },
  {
    slug: 'sealed-control-box-housing',
    model: 'YG-AC-016',
    name: 'Sealed Control Box Housing',
    series: 'ac-hvac',
    material: 'steel',
    dimsCm: [19.6, 10.3, 9.5],
    weightG: 244,
    thickness: '0.5–1.2 mm',
    tolerance: '±0.3 mm',
    finish: 'Galvanized steel',
    moq: '500 pcs',
    process: 'One-piece progressive folding & hole punching',
    overview: 'Compact folded enclosure engineered for compact inverter modules, relays, and heat-pump control boards requiring enclosed splash protection.',
    features: ['Overlap-folded housing minimizes moisture ingress', 'Integrated grommet windows organize wiring harnesses', 'Rigid twist-free stamped mounting brackets'],
    applications: ['Air Conditioners', 'Air-Source Heat Pumps', 'Commercial Chiller Controllers'],
    image: r2Url('products/sealed-control-box-housing-1.jpg'),
    images: [r2Url('products/sealed-control-box-housing-1.jpg'), r2Url('products/sealed-control-box-housing-2.jpg')],
  },
  {
    slug: 'integrated-riveted-partition-shroud',
    model: 'YG-AC-017',
    name: 'Integrated Riveted Partition Shroud',
    series: 'ac-hvac',
    material: 'steel',
    dimsCm: [50.8, 23.2, 12.6],
    weightG: 545,
    thickness: '0.5–1.5 mm',
    tolerance: '±0.3 mm',
    finish: 'Galvanized steel',
    moq: '500 pcs',
    process: 'Multi-station stamping & automated rivet sub-assembly',
    overview: 'Pre-riveted multi-piece HVAC module merging airflow deflectors, blower divider walls, and electrical shrouds into one drop-in assembly.',
    features: ['Pre-riveted factory module eliminates customer sub-assembly steps', 'Controlled joint alignment prevents airflow whistling', 'Integrated louvers and harness mounting clips'],
    applications: ['Wall-Mounted & Cabinet Indoor AC Units', 'Packaged Air Handlers'],
    image: r2Url('products/integrated-riveted-partition-shroud-1.jpg'),
    images: [r2Url('products/integrated-riveted-partition-shroud-1.jpg'), r2Url('products/integrated-riveted-partition-shroud-2.jpg')],
  },
  {
    slug: 'exhaust-hood-top-cover-plate',
    model: 'YG-AC-018',
    name: 'Exhaust Hood & Top Cover Plate',
    series: 'ac-hvac',
    material: 'steel',
    dimsCm: [80.0, 25.8, 2.9],
    weightG: 1270,
    thickness: '0.5–1.2 mm',
    tolerance: '±0.3 mm',
    finish: 'Black, White, Gray, or High-Gloss White outdoor powder coat',
    moq: '500 pcs',
    process: 'Embossed stamping, hemmed bending & UV powder coating',
    overview: 'Weather-resistant top enclosure cover panel stamped with crown stiffening ribs to protect fan motors and coils against rain and wind.',
    features: ['Embossed ribs prevent sheet drumming noise under high fan speeds', 'Folded drip margins shed rainwater clear of cabinet seams', 'Snap-and-bolt fastener options simplify field service'],
    applications: ['Residential Outdoor AC Units', 'Commercial Condensing Enclosures'],
    image: r2Url('products/exhaust-hood-top-cover-plate-1.jpg'),
    images: [r2Url('products/exhaust-hood-top-cover-plate-1.jpg'), r2Url('products/exhaust-hood-top-cover-plate-2.jpg')],
  },
  {
    slug: 'indoor-outdoor-steel-chair-frame',
    model: 'YG-FUR-019',
    name: 'Indoor-Outdoor Cold-Rolled Steel Chair Frame',
    series: 'furniture',
    material: 'steel',
    dimsCm: [43.0, 37.0, 73.0],
    weightG: 3201,
    thickness: '1.2–2.0 mm tube wall',
    tube: '1.2–2.0 mm wall',
    tolerance: '±0.5 mm',
    finish: 'Outdoor Black, White, Gray, or High-Gloss White powder coat',
    moq: '500 pcs',
    process: 'CNC tube cutting, rotary bending, welding & electrostatic coating',
    overview: 'Precision-bent and welded cold-rolled steel tube seating support frame coated on our conveyor line for commercial patio and indoor seating.',
    features: ['Cruciform cross-brace structure provides rigid load support', 'Polished weld seams before coating prevent snag points', 'Weather-resistant electrostatic powder finish'],
    applications: ['Courtyard & Cafe Seating', 'Balcony Leisure Chairs', 'Institutional Desk Frames'],
    image: r2Url('products/indoor-outdoor-steel-chair-frame-1.jpg'),
    images: [r2Url('products/indoor-outdoor-steel-chair-frame-1.jpg'), r2Url('products/indoor-outdoor-steel-chair-frame-2.jpg')],
  },
  {
    slug: 'aluminum-defrost-drip-tray',
    model: 'YG-ALU-020',
    name: 'Aluminum Defrost Drip Tray',
    series: 'aluminum',
    material: 'aluminum',
    dimsCm: [63.0, 10.0, 7.5],
    weightG: 80,
    thickness: '0.5–1.5 mm',
    tolerance: '±0.3 mm',
    finish: 'Bare mill aluminum finish',
    moq: '500 pcs',
    process: 'Deep-draw sheet forming, end folding & notch punching',
    overview: 'Lightweight (80 g) formed aluminum defrost condensate collector engineered for seamless corrosion resistance and fast thermal evaporation.',
    features: ['Contoured channel guides defrost water smoothly without spillage', 'Weld-free deep-drawn trough avoids hairline seam cracks', 'High thermal conductivity accelerates ambient evaporation'],
    applications: ['Refrigerator Evaporator Sections', 'Commercial Freezers & Defrost Units'],
    image: r2Url('products/aluminum-defrost-drip-tray-1.jpg'),
    images: [r2Url('products/aluminum-defrost-drip-tray-1.jpg'), r2Url('products/aluminum-defrost-drip-tray-2.jpg')],
    configuratorPart: 'drip-tray',
  },
]

export const materialLabels: Record<MaterialClass, string> = {
  steel: 'Galvanized & Cold-Rolled Steel',
  aluminum: 'Aluminum Alloy',
}

export function getProduct(slug: string, list: Product[] = products) {
  return list.find((p) => p.slug === slug)
}

export function getSeries(id: SeriesId, list: Series[] = series) {
  return list.find((s) => s.id === id) ?? series[0]
}

export function productsInSeries(id: SeriesId, list: Product[] = products) {
  return list.filter((p) => p.series === id)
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
