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
    group: "Products & Specs",
    q: "What specifications or models are available?",
    a: "We manufacture refrigerator and air-conditioner stamped hardware, automotive sheet-metal components, tubular steel table and chair frames, and aluminum refrigeration trays across 20 standard models and custom assemblies.",
  },
  {
    group: "Products & Specs",
    q: "Do you support customized size, material, color, or process?",
    a: "Yes. Dimensions, steel or aluminum grade (0.27-2.0 mm sheet gauge), coating color (black, white, light or dark gray, high-gloss white, galvanized), and surface finish can all be tailored to engineering drawings.",
  },
  {
    group: "Products & Specs",
    q: "Can engineering samples be provided for fitment verification?",
    a: "Yes. Pre-production engineering samples can be produced and supplied prior to batch release to verify hole positions, flatness, and assembly clearance.",
  },
  {
    group: "Products & Specs",
    q: "Do products come with technical data sheets or test reports?",
    a: "Yes. Technical specification summaries, incoming and outgoing dimensional inspection records, and salt-spray or coating test reports are available upon request.",
  },
  {
    group: "Products & Specs",
    q: "What industries or applications are your metal assemblies built for?",
    a: "Our components serve residential refrigerators, commercial freezers, household and light commercial air conditioners, small home appliances, automotive chassis brackets, marine hardware, and steel furniture frames.",
  },
  {
    group: "Products & Specs",
    q: "Do you support OEM and ODM collaborative engineering?",
    a: "Yes. Our 20+ R&D engineers support full OEM drawing manufacturing as well as ODM tooling design, structural optimization, and cost-reduction value engineering.",
  },
  {
    group: "Products & Specs",
    q: "What performance advantages distinguish Yaguang stamped components?",
    a: "High dimensional repeatability, long-term deformation stability, uniform powder coating adhesion, and corrosion durability across continuous appliance duty cycles.",
  },
  {
    group: "MOQ & Pricing",
    q: "What is the standard Minimum Order Quantity (MOQ)?",
    a: "The standard Minimum Order Quantity (MOQ) is 500 pieces per part number.",
  },
  {
    group: "MOQ & Pricing",
    q: "Do you offer tiered pricing or project-based single quotations?",
    a: "We issue clear single-tier itemized quotations calibrated to your part drawing, material gauge, coating specification, and planned annual order volume.",
  },
  {
    group: "MOQ & Pricing",
    q: "Does quotation pricing include packaging, shipping, or taxes?",
    a: "Yes, itemized quotations can be structured to include protective packaging, designated freight delivery, and applicable tax terms clearly stated in the commercial offer.",
  },
  {
    group: "MOQ & Pricing",
    q: "Do you support long-term cooperation pricing or volume discounts?",
    a: "Yes. Long-term OEM supply agreements and recurring quarterly or annual volume commitments qualify for partner pricing schedules.",
  },
  {
    group: "MOQ & Pricing",
    q: "Will prices fluctuate with raw materials or exchange rates?",
    a: "Yes. Because sheet steel coils, aluminum strip, and powder resin represent the primary cost base, quotes reflect current raw-material indices and exchange rates during validity.",
  },
  {
    group: "Sampling",
    q: "Can engineering samples be shipped internationally or to customer plants?",
    a: "Yes. Completed engineering samples are securely packed and dispatched to domestic or overseas R&D centers and assembly plants.",
  },
  {
    group: "Sampling",
    q: "Are engineering samples charged and refundable?",
    a: "Initial sampling charges apply based on prototype tooling requirements and may be refunded against confirmed mass-production purchase volume per agreement.",
  },
  {
    group: "Sampling",
    q: "What is the standard lead time for tooling and engineering samples?",
    a: "Standard lead time for custom tooling fabrication and first-article engineering sample submission is 30 days from drawing freeze.",
  },
  {
    group: "Sampling",
    q: "Do customized parts support sample approval before mass production?",
    a: "Yes. Full dimensional verification and customer first-article sign-off are completed before scheduling batch stamping runs.",
  },
  {
    group: "Sampling",
    q: "Are mass shipments consistent with approved engineering samples?",
    a: "Yes. Serial production follows the frozen progressive die, process route, and OQC gauges locked during sample sign-off.",
  },
  {
    group: "Production & Delivery",
    q: "What is the standard mass-production lead time after ordering?",
    a: "Standard mass-production cycle time is 30 days after formal order confirmation and sample sign-off.",
  },
  {
    group: "Production & Delivery",
    q: "Is bulk delivery lead time stable for recurring OEM schedules?",
    a: "Yes. Dedicated multi-plant stamping capacity across 300+ machines (200T-630T) maintains reliable replenishment schedules for Tier-1 appliance lines.",
  },
  {
    group: "Production & Delivery",
    q: "Will lead times be extended during peak appliance seasons?",
    a: "No. Scheduled partner capacity across our affiliated plants prevents peak-season lead-time extension beyond agreed delivery windows.",
  },
  {
    group: "Production & Delivery",
    q: "Do you support urgent or expedited production runs?",
    a: "Yes. Multi-shift press line scheduling and dedicated logistics coordination support expedited delivery when emergency production slots are required.",
  },
  {
    group: "Production & Delivery",
    q: "Can you provide production progress updates during manufacturing?",
    a: "Yes. Regular milestone feedback covering coil blanking, stamping, powder coating, and pre-dispatch inspection is shared throughout fabrication.",
  },
  {
    group: "Quality Control",
    q: "Do you operate a documented quality control process?",
    a: "Yes. Production operates under CQM ISO 9001 quality management procedures spanning incoming material verification, first-article inspection, in-process checks, and outgoing OQC audit.",
  },
  {
    group: "Quality Control",
    q: "Do you support third-party inspection before shipment?",
    a: "Yes. Customer quality teams and accredited third-party inspection agencies are welcome to inspect batches on-site prior to shipment.",
  },
  {
    group: "Quality Control",
    q: "Do you provide inspection reports and outgoing factory quality records?",
    a: "Yes. Lot-level outgoing inspection reports and dimensional and coating verification sheets accompany shipments as required.",
  },
  {
    group: "Quality Control",
    q: "How are quality deviations handled during production or delivery?",
    a: "Any non-conformance triggers immediate root-cause containment and corrective action measures in accordance with our ISO 9001 quality management system.",
  },
]
