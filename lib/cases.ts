import { r2Url } from '@/lib/media-r2'

export interface CaseGalleryItem {
  title: string
  imageUrl: string
}

export interface OemCase {
  id: string
  name: string
  sector: string
  shareBadge: string
  summary: string
  programs: string[]
  gallery: CaseGalleryItem[]
}

export const oemCases: OemCase[] = [
  {
    id: 'haier',
    name: 'Haier Group',
    sector: 'Refrigeration & Cold-Chain Appliances',
    shareBadge: '54% Share · RMB 190M Annual Supply',
    summary:
      'Primary sheet-metal backplate, chassis, door beam, hinge, and defrost tray supplier across Haier domestic and commercial refrigerator assembly lines.',
    programs: [
      '1252 vertical beam & stamped rear panel assemblies',
      '4703 perforated upper front beams & center mullions',
      'BM21 embossed rear plates & upper door hinges',
    ],
    gallery: [
      { title: 'Haier 1252 Vertical Stamped Backplate', imageUrl: r2Url('cases/haier-1252-vertical-back-assembly-hd.jpg') },
      { title: 'Haier 4703 Perforated Top Beam', imageUrl: r2Url('cases/haier-4703-top-beam-stamped-hd.jpg') },
      { title: 'Haier Upper Hinge Stamped Pair', imageUrl: r2Url('cases/haier-bm21-backplate-embossed-hd.jpg') },
      { title: 'Haier BM21 Embossed Rear Plate', imageUrl: r2Url('cases/haier-upper-hinge-pair-hd.jpg') },
    ],
  },
  {
    id: 'lg',
    name: 'LG Electronics',
    sector: 'Global Refrigerator & Appliance Platforms',
    shareBadge: '30%+ Share · RMB 240M + 10M Supply',
    summary:
      'Long-term cooperative Tier-1 partner recognized with LG Cost Competitiveness 1st Place and Excellent Cooperation Awards for precision compressor bases and beams.',
    programs: [
      'Compressor mounting base chassis & support plates',
      'Stamped refrigerator backplates & upper/lower beams',
      'Yangzhou refrigerator structural stamping line supply',
    ],
    gallery: [
      { title: 'Refrigerator Bottom Steel Plate Assembly', imageUrl: r2Url('products/bottom-steel-plate-assembly-1.jpg') },
      { title: 'Compressor Base Chassis Assembly', imageUrl: r2Url('products/refrigerator-chassis-assembly-1.jpg') },
      { title: 'Stamped Refrigerator Backplate', imageUrl: r2Url('products/rear-backplate-assembly-1.jpg') },
    ],
  },
  {
    id: 'hisense',
    name: 'Hisense Group',
    sector: 'Huzhou HVAC & Yangzhou Refrigeration',
    shareBadge: '40% Combined Share · RMB 140M',
    summary:
      'Dual-division Tier-1 partner serving Huzhou Air-Conditioning (RMB 80M / 23% procurement share) and Yangzhou Refrigeration (RMB 60M / 17% share).',
    programs: [
      '915 roll-formed center beams & 722 upper front beams',
      '572 vertical mullions & stamped compressor cover shields',
      'Split AC outdoor chassis, electrical boxes & partitions',
    ],
    gallery: [
      { title: 'Hisense 915 Center Beam Assembly', imageUrl: r2Url('cases/hisense-915-middle-beam-hd.jpg') },
      { title: 'Hisense 722 Upper Front Beam', imageUrl: r2Url('cases/hisense-722-upper-beam-hd.jpg') },
      { title: 'Hisense 572 Punched Vertical Beam', imageUrl: r2Url('cases/hisense-572-vertical-beam-hd.jpg') },
    ],
  },
  {
    id: 'midea',
    name: 'Midea Group',
    sector: 'HVAC & Residential Refrigeration Systems',
    shareBadge: 'Multi-Plant OEM Hardware Partner',
    summary:
      'Precision stamped condenser side plates, coated top hoods, evaporator guide rails, and electrical boxes supporting Midea residential HVAC platforms.',
    programs: [
      'Outdoor condenser end plates & weather-resistant top covers',
      'Evaporator guide strips, wire-tube cold plates & partitions',
    ],
    gallery: [
      { title: 'Midea Outdoor Hood & Top Cover Plate', imageUrl: r2Url('products/exhaust-hood-top-cover-plate-1.jpg') },
      { title: 'Midea Condenser Tube-Sheet End Plate', imageUrl: r2Url('products/condenser-tube-sheet-end-plate-1.jpg') },
      { title: 'Midea Evaporator Coil & Cold Plate', imageUrl: r2Url('cases/midea-evaporator-coil-plate-hd.jpg') },
    ],
  },
  {
    id: 'samsung',
    name: 'Samsung Electronics',
    sector: 'Precision Evaporators & Stamped Assemblies',
    shareBadge: '2010 Quality Excellence Winner',
    summary:
      'Supplier of multi-layer wire-on-tube and finned evaporator assemblies recognized with the Samsung Electronics (Suzhou) Quality Excellence Award.',
    programs: [
      'Multi-tier wire-on-tube & roll-bond evaporator sub-assemblies',
      'Precision appliance stamping verified by salt-spray labs',
    ],
    gallery: [
      { title: 'Samsung Multi-Layer Evaporator 1', imageUrl: r2Url('cases/samsung-wire-evaporator-1-hd.jpg') },
      { title: 'Samsung Finned Evaporator 2', imageUrl: r2Url('cases/samsung-wire-evaporator-2-hd.jpg') },
      { title: 'Samsung Quality Excellence Plaque', imageUrl: r2Url('certificates/12-samsung-quality-excellence-2010.jpg') },
    ],
  },
  {
    id: 'sanyo-frestech-aucma',
    name: 'Sanyo, Frestech & Aucma',
    sector: 'Commercial Freezers & Cold-Chain Lines',
    shareBadge: '3% Aucma Share · Key Supplier Honors',
    summary:
      'Cooperative OEM programs providing deep-drawn aluminum drip pans, compressor support plates, and structural beams to regional appliance leaders.',
    programs: [
      'Aucma cold-chain cabinet hardware (RMB 10M annual supply)',
      'Henan Xinfei / Frestech Key Cooperative Supplier program',
      'Sanyo stamped compressor cover & base support plates',
    ],
    gallery: [
      { title: 'Sanyo Compressor Support Plate', imageUrl: r2Url('cases/sanyo-compressor-plate-hd.jpg') },
      { title: 'Frestech Key Supplier Plaque', imageUrl: r2Url('certificates/13-frestech-key-supplier-2006.jpg') },
      { title: 'Deep-Drawn Aluminum Drip Tray', imageUrl: r2Url('cases/haier-defrost-drip-tray-hd.jpg') },
    ],
  },
]

export type CertCategory = 'Management system' | 'Licence' | 'Credit' | 'Partner honor'

export interface Certificate {
  id: string
  title: string
  issuer: string
  year?: string
  category: CertCategory
  description: string
  image: string
  imageWidth?: number
  imageHeight?: number
}

export const certificates: Certificate[] = [
  {
    id: 'c01',
    title: 'CQM ISO 9001 Quality Management System Certificate (English)',
    issuer: 'China Quality Mark Certification Group (CQM)',
    year: 'ISO 9001',
    category: 'Management system',
    description:
      'English edition of ISO 9001 certification covering stamping of metal products, spray-coating parts, and refrigeration fittings for Jiangsu Yaguang Metal Products Co., Ltd.',
    image: r2Url('certificates/08-iso9001-cqm-english.jpg'),
  },
  {
    id: 'c02',
    title: 'CQM ISO 9001 Quality Management System Certificate (Original)',
    issuer: 'China Quality Mark Certification Group (CQM)',
    year: 'ISO 9001',
    category: 'Management system',
    description:
      'Official registered CQM Quality Management System certificate held by Jiangsu Yaguang Metal Products Co., Ltd. for supplier audits.',
    image: r2Url('certificates/07-iso9001-cqm-chinese.jpg'),
  },
  {
    id: 'c03',
    title: 'National Industrial Product Production License',
    issuer: 'AQSIQ — People’s Republic of China',
    year: 'Verified Permit',
    category: 'Licence',
    description:
      'Statutory national manufacturing production license confirming authorized regulated fabrication of industrial appliance accessories.',
    image: r2Url('certificates/06-national-industrial-production-license.jpg'),
  },
  {
    id: 'c04',
    title: 'LG Electronics — Cost Competitiveness Excellent Supplier (1st Place)',
    issuer: 'LG Electronics',
    year: 'Rank #1',
    category: 'Partner honor',
    description:
      '1st Place supplier excellence plaque recognizing Yaguang’s tooling cost engineering and batch manufacturing competitiveness for LG Refrigerator divisions.',
    image: r2Url('certificates/17-lg-cost-competitiveness-1st.jpg'),
  },
  {
    id: 'c05',
    title: 'Samsung Electronics Suzhou — Quality Excellence Award',
    issuer: 'Samsung Electronics (Suzhou) Co., Ltd.',
    year: '2010',
    category: 'Partner honor',
    description:
      'Quality excellence plaque presented to Jiangsu Xincheng Electrical General Factory (Yaguang Group) for dimensional and surface consistency.',
    image: r2Url('certificates/12-samsung-quality-excellence-2010.jpg'),
  },
  {
    id: 'c06',
    title: 'LG Electronics — Certificate of Commendation (Excellent Partner)',
    issuer: 'LG Electronics (LGETR)',
    year: '2006',
    category: 'Partner honor',
    description:
      'Formal signed commendation certificate from LG Electronics acknowledging reliable supply-chain delivery and component craftsmanship.',
    image: r2Url('certificates/11-lg-commendation-certificate-2006.jpg'),
  },
  {
    id: 'c07',
    title: 'Henan Xinfei (Frestech) — Key Cooperative Supplier Plaque',
    issuer: 'Henan Xinfei Electric Co., Ltd.',
    year: '2006',
    category: 'Partner honor',
    description:
      'Key Strategic Cooperative Supplier distinction awarded to Jiangsu Xincheng Electrical General Factory by Frestech.',
    image: r2Url('certificates/13-frestech-key-supplier-2006.jpg'),
  },
  {
    id: 'c08',
    title: 'LG Electronics — Excellent Cooperative Supplier Commendation Plaque',
    issuer: 'LG Electronics Refrigerator Division',
    year: 'Partner Award',
    category: 'Partner honor',
    description:
      'Commendation award recognizing Jiangsu Yaguang Metal Products Co., Ltd. for high-volume refrigerator structural supply.',
    image: r2Url('certificates/09-lg-excellent-supplier-plaque.jpg'),
  },
  {
    id: 'c09',
    title: 'LG Electronics — Annual Cooperation Partner Metal Trophy',
    issuer: 'LG Electronics',
    year: 'Partner Trophy',
    category: 'Partner honor',
    description:
      'Commemorative supplier sculpture recognizing sustained annual collaboration across LG appliance stamping lines.',
    image: r2Url('certificates/15-lg-annual-partner-metal-trophy.jpg'),
  },
  {
    id: 'c10',
    title: 'Annual Excellent Cooperative Supplier — Crystal Diamond Trophy',
    issuer: 'OEM Appliance Partner',
    year: '2005',
    category: 'Partner honor',
    description:
      'Crystal supplier honor recognizing outstanding dimensional repeatability and on-time production execution.',
    image: r2Url('certificates/16-diamond-excellent-supplier-trophy.jpg'),
  },
  {
    id: 'c11',
    title: 'Outstanding Cooperative Supplier — Crystal Award Shield',
    issuer: 'OEM Appliance Partner',
    year: 'Partner Award',
    category: 'Partner honor',
    description:
      'Crystal commendation shield awarded for reliable multi-plant stamped component fulfillment.',
    image: r2Url('certificates/10-outstanding-supplier-crystal-award.jpg'),
  },
  {
    id: 'c12',
    title: 'Cooperative Supplier Excellence — Golden Trophy',
    issuer: 'Enterprise & Industrial Honor',
    year: 'Honor Trophy',
    category: 'Partner honor',
    description:
      'Golden supplier excellence trophy honoring dependable manufacturing performance and industrial quality discipline.',
    image: r2Url('certificates/14-golden-supplier-trophy.jpg'),
  },
  {
    id: 'c13',
    title: 'AAA Enterprise Credit Rating Plaque',
    issuer: 'United Credit Rating Co., Ltd. (Jiangsu)',
    year: '2006–2007',
    category: 'Credit',
    description:
      'Highest AAA corporate credit rating granted to Jiangsu Yaguang Metal Products Co., Ltd. for financial and commercial integrity.',
    image: r2Url('certificates/01-credit-aaa-rating.jpg'),
  },
  {
    id: 'c14',
    title: 'Provincial Special-Grade Credit Enterprise Plaque',
    issuer: 'China Construction Bank Jiangsu Credit Committee',
    year: '1996',
    category: 'Credit',
    description:
      'Provincial banking special-grade credit classification documenting long-standing corporate stability.',
    image: r2Url('certificates/02-provincial-special-credit-1996.jpg'),
  },
  {
    id: 'c15',
    title: 'AA Enterprise Credit Rating Plaque',
    issuer: 'China Construction Bank Jiangsu Credit Committee',
    year: '1997',
    category: 'Credit',
    description:
      'Consecutive AA corporate credit standing awarded for consistent commercial governance.',
    image: r2Url('certificates/03-credit-aa-rating-1997.jpg'),
  },
  {
    id: 'c16',
    title: 'High Contract & Keep Promise Business Enterprise',
    issuer: 'Taizhou Administration for Industry & Commerce',
    year: '1998',
    category: 'Credit',
    description:
      'Municipal recognition certifying honest contract fulfillment and transparent commercial conduct.',
    image: r2Url('certificates/04-contract-honoring-creditworthy-1998.jpg'),
  },
  {
    id: 'c17',
    title: 'National Medium-Sized Industrial Enterprise Plaque',
    issuer: 'Ministry of Agriculture of the PRC',
    year: 'National Honor',
    category: 'Licence',
    description:
      'National industrial-scale distinction conferred on Jiangsu Yaguang’s multi-workshop manufacturing operations.',
    image: r2Url('certificates/05-national-medium-enterprise.jpg'),
  },
]
