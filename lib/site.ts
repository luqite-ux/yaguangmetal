export const company = {
  name: 'Jiangsu Yaguang Metal Products Co., Ltd.',
  short: 'Yaguang Metal',
  domain: 'yaguangmetal.com',
  url: 'https://yaguangmetal.com',
  founded: 1988,
  email: 'info@yaguangmetal.com',
  phone: '+86 17768606618',
  phoneHref: 'tel:+8617768606618',
  address:
    'Bianbei Village, Yuxi Town, Jiangyan District, Taizhou, Jiangsu Province, China',
  copyright: `Copyright © ${new Date().getFullYear()} Jiangsu Yaguang Metal Products Co., Ltd. All rights reserved.`,
} as const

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
  { name: 'Taizhou Headquarters', kind: 'Headquarters', place: 'Taizhou, Jiangsu' },
  { name: 'Qingdao Branch', kind: 'Branch', place: 'Qingdao, Shandong' },
  { name: 'Jiangsu Xincheng Electrical General Factory', kind: 'Factory', place: 'Jiangsu' },
  { name: 'Huzhou Huixing Metal Products', kind: 'Factory', place: 'Huzhou, Zhejiang' },
  { name: 'Yangzhou Branch', kind: 'Branch', place: 'Yangzhou, Jiangsu' },
  { name: 'Xincheng Logistics', kind: 'Logistics', place: 'Jiangsu' },
] as const

export const equipment = [
  '200T–630T stamping presses',
  'Automated roll-forming lines',
  'Steel coil slitting & leveling',
  'CNC punching & edge hemming',
  'Electrostatic powder coating',
  'Salt-spray corrosion testing',
] as const
