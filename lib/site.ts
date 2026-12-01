import { r2Url } from '@/lib/media-r2'

export const company = {
  name: 'Jiangsu Yaguang Metal Products Co., Ltd.',
  short: 'Yaguang Metal',
  domain: 'yaguangmetal.com',
  url: 'https://yaguangmetal.com',
  founded: 1988,
  email: 'info@yaguangmetal.com',
  phone: '+86-17768606618',
  phoneHref: 'tel:+8617768606618',
  address: 'Bianbei Village, Yuxi Town, Jiangyan District, Taizhou, Jiangsu Province, China',
  get copyright() {
    return `Copyright © ${new Date().getFullYear()} Jiangsu Yaguang Metal Products Co., Ltd. All rights reserved.`
  },
} as const

export const heroBanners = [
  r2Url('banners/1.jpg'),
  r2Url('banners/2.jpg'),
  r2Url('banners/3.jpg'),
] as const

export const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'Products', href: '/products', mega: true },
  { label: 'OEM Cases', href: '/cases' },
  { label: 'Quality & Certificates', href: '/quality' },
  { label: 'About', href: '/about' },
  { label: 'FAQ', href: '/faq' },
  { label: 'News', href: '/news' },
  { label: 'Contact', href: '/contact' },
] as const

export const scaleStats = [
  { value: '1988', label: 'Year founded', note: 'Precision stamping since day one' },
  { value: '50,000', unit: 'm²', label: 'Factory campus', note: 'Taizhou, Jiangsu' },
  { value: '600', label: 'Workers', note: 'Across stamping, tooling and coating' },
  { value: '20+', label: 'R&D engineers', note: 'Tooling and process engineering' },
  { value: '300+', label: 'Metal processing machines', note: '200T–630T presses, roll-forming, slitting' },
] as const

export const workshops = [
  { count: 5, label: 'Stamping workshops', detail: '200T–630T press lines with automated handling' },
  { count: 1, label: 'Steel coil slitting & leveling workshop', detail: 'Coil-to-blank preparation in-house' },
  { count: 1, label: 'Mold workshop', detail: 'Progressive and transfer die build and upkeep' },
  { count: 1, label: 'Powder-coating workshop', detail: 'Electrostatic coating for finished assemblies' },
] as const

export const plants = [
  {
    name: 'Jiangsu Yaguang Metal Products Co., Ltd.',
    kind: 'Headquarters',
    place: 'Taizhou, Jiangsu',
    image: r2Url('company/hq-gate.jpg'),
  },
  {
    name: 'Qingdao Branch',
    kind: 'Branch',
    place: 'Qingdao, Shandong',
    image: r2Url('company/qingdao-branch.jpg'),
  },
  {
    name: 'Jiangsu Xincheng Electrical General Factory',
    kind: 'Factory',
    place: 'Taizhou, Jiangsu',
    image: r2Url('company/xingcheng-plant.jpg'),
  },
  {
    name: 'Huzhou Huixing Metal Products Co., Ltd.',
    kind: 'Factory',
    place: 'Huzhou, Zhejiang',
    image: r2Url('company/huzhou-branch.jpg'),
  },
  {
    name: 'Yangzhou Branch (Xincheng Sheet Metal)',
    kind: 'Branch',
    place: 'Yangzhou, Jiangsu',
    image: r2Url('company/yangzhou-branch.jpg'),
  },
  {
    name: 'Xincheng Logistics Co., Ltd.',
    kind: 'Logistics',
    place: 'Jiangsu',
    image: r2Url('company/mold-rack-aisle.jpg'),
  },
] as const

export const equipment = [
  '200T–630T stamping presses',
  'Automated roll-forming lines',
  'Steel coil slitting & leveling',
  'CNC punching & edge hemming',
  'Electrostatic powder coating',
  'Salt-spray corrosion testing',
] as const

export const equipmentShowcase = [
  { title: '630T Hydraulic Press Line', group: 'Stamping Presses', image: r2Url('equipment/press-630t.jpg') },
  { title: '500T Deep-Draw Press Cell', group: 'Stamping Presses', image: r2Url('equipment/press-500t.jpg') },
  { title: '250T High-Speed Progressive Press', group: 'Stamping Presses', image: r2Url('equipment/press-250t.jpg') },
  { title: 'Robotic Multi-Press Cell', group: 'Automation', image: r2Url('equipment/robotic-stamping-cell.jpg') },
  { title: 'Bottom Plate Automated Line', group: 'Automation', image: r2Url('equipment/bottom-plate-line.jpg') },
  { title: 'Middle Beam Roll-Forming Line', group: 'Roll-Forming', image: r2Url('equipment/beam-roll-forming-line.jpg') },
  { title: 'Electrostatic Powder-Coating Line', group: 'Finishing', image: r2Url('equipment/powder-coating-line.jpg') },
  { title: 'Tooling & Die Maintenance Shop', group: 'Tooling', image: r2Url('company/mold-workshop.jpg') },
] as const

export const qcShowcase = [
  { title: 'Dedicated Metrology & Testing Center', image: r2Url('quality/testing-center.jpg') },
  { title: '2D Optical Image Measuring Projector', image: r2Url('quality/optical-projector-2d.jpg') },
  { title: 'Salt-Spray Corrosion Lab', image: r2Url('quality/salt-spray-lab.jpg') },
  { title: 'Salt-Spray Chamber', image: r2Url('quality/salt-spray-chamber.jpg') },
  { title: 'High-Low Thermal Cycling Chamber', image: r2Url('quality/high-low-temp-chamber.jpg') },
  { title: 'Constant Temp & Humidity Chamber', image: r2Url('quality/constant-temp-humidity.jpg') },
  { title: 'Universal Tensile & Pull Tester', image: r2Url('quality/tensile-tester.jpg') },
  { title: 'QNix Coating Thickness Gauge', image: r2Url('quality/qnix-coating-gauge.jpg') },
  { title: 'DR61 Digital Gloss Meter', image: r2Url('quality/gloss-meter.jpg') },
  { title: 'Golden Sealed Sample Room', image: r2Url('quality/sample-sealing-room.jpg') },
] as const

export interface FaqEntry {
  group: string
  q: string
  a: string
}

export const faqEntries: FaqEntry[] = [
  {
    group: 'Products & Specs',
    q: 'What product series and structural parts does Jiangsu Yaguang manufacture?',
    a: 'We manufacture precision sheet-metal stampings for refrigerators and air conditioners, roll-formed structural beams, automotive sheet-metal hardware, formed aluminum refrigeration trays, and powder-coated tubular steel furniture frames.',
  },
  {
    group: 'Products & Specs',
    q: 'Do you support custom dimensions, materials, finishes, and stamping processes?',
    a: 'Yes. All OEM assemblies are customizable by alloy grade (galvanized steel, cold-rolled steel, aluminum), sheet thickness (0.27–2.0 mm), die geometry, perforation patterns, and electrostatic powder-coat colors from customer 2D/3D CAD drawings.',
  },
  {
    group: 'Products & Specs',
    q: 'Can engineering samples and technical inspection reports be provided?',
    a: 'Yes. Engineering samples alongside dimensional inspection sheets, RoHS compliance records, and factory quality test reports are provided for customer validation prior to volume release.',
  },
  {
    group: 'Products & Specs',
    q: 'Which industries and end applications are your metal assemblies built for?',
    a: 'Our components serve household and commercial refrigerators, split and packaged air conditioners, small appliances, automotive subsystems, marine fittings, and indoor-outdoor furniture.',
  },
  {
    group: 'Products & Specs',
    q: 'Do you support OEM and ODM collaborative engineering?',
    a: 'Yes. Backed by over 20 R&D engineers and dedicated VAVE cost-optimization and tooling teams, we co-develop die layouts and automated production lines with Tier-1 OEM buyers.',
  },
  {
    group: 'Products & Specs',
    q: 'What tolerances and performance advantages distinguish Yaguang stamped parts?',
    a: 'Typical dimensional repeatability holds ±0.2–0.3 mm (down to ±0.2 mm on condenser tube-sheet collars), with burr-free hemmed edges and corrosion-resistant finishes validated under laboratory testing.',
  },
  {
    group: 'Orders & Pricing',
    q: 'What is the standard Minimum Order Quantity (MOQ)?',
    a: 'Standard OEM production MOQ is 500 pieces per SKU; multi-item consolidation and scheduled framework call-offs can be coordinated during project quotation.',
  },
  {
    group: 'Orders & Pricing',
    q: 'How are volume quotations, packaging, and Incoterms structured?',
    a: 'We provide clean itemized quotations tailored to project volume, clarifying packaging, inland/export freight, and applicable taxes upfront in writing.',
  },
  {
    group: 'Orders & Pricing',
    q: 'Do you offer long-term partner pricing and raw-material transparency?',
    a: 'Yes. Long-term OEM framework buyers qualify for volume pricing, with raw-material or FX indexation terms aligned transparently on multi-year supply schedules.',
  },
  {
    group: 'Sampling & Lead Time',
    q: 'What is the standard lead time for tooling samples and mass production?',
    a: 'Custom prototyping and mass-production fulfillment generally operate on a 30-day schedule, with progress checkpoints reported throughout fabrication and expedited scheduling supported when required.',
  },
  {
    group: 'Sampling & Lead Time',
    q: 'Are sample fees refundable and are mass shipments consistent with approved samples?',
    a: 'Yes. Sample tooling charges are refundable against confirmed volume programs, and mass-production runs are strictly controlled against golden sealed samples under full ERP traceability.',
  },
  {
    group: 'Quality Control',
    q: 'What quality systems and inspection checkpoints govern production?',
    a: 'Operations follow ISO 9001, ISO 14001, IATF 16949, and 6S shop-floor management across every process step, including 2D optical projection, salt-spray resistance testing, coating thickness verification, and third-party pre-shipment inspection.',
  },
  {
    group: 'Quality Control',
    q: 'How are quality deviations handled during production or delivery?',
    a: 'Any confirmed deviation triggers immediate lot containment and root-cause corrective actions executed strictly under our documented ISO 9001 quality management system.',
  },
]
