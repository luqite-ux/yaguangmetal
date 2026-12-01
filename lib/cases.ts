export interface OemCase {
  id: string
  name: string
  sector: string
  programs: string[]
}

export const oemCases: OemCase[] = [
  { id: 'lg', name: 'LG Electronics', sector: 'Home appliances', programs: ['Appliance stamped assemblies'] },
  { id: 'haier', name: 'Haier', sector: 'Home appliances', programs: ['Refrigeration and air-conditioning hardware'] },
  {
    id: 'hisense',
    name: 'Hisense',
    sector: 'Home appliances',
    programs: ['Huzhou air-conditioner program', 'Yangzhou refrigerator program'],
  },
  { id: 'midea', name: 'Midea', sector: 'Home appliances', programs: ['Appliance stamped assemblies'] },
  { id: 'samsung', name: 'Samsung', sector: 'Home appliances', programs: ['Appliance stamped assemblies'] },
  { id: 'aucma', name: 'Aucma', sector: 'Refrigeration', programs: ['Refrigeration hardware'] },
  { id: 'sanyo', name: 'Sanyo', sector: 'Home appliances', programs: ['Appliance stamped assemblies'] },
  { id: 'frestech', name: 'Frestech', sector: 'Refrigeration', programs: ['Refrigeration hardware'] },
]

export type CertCategory = 'Management system' | 'Licence' | 'Credit' | 'Partner honor'

export interface Certificate {
  id: string
  title: string
  issuer: string
  category: CertCategory
  description: string
  image?: string
  imageWidth?: number
  imageHeight?: number
}

export const certificates: Certificate[] = [
  {
    id: 'iso9001-en',
    title: 'ISO 9001 Quality Management System Certificate',
    issuer: 'CQM · English edition',
    category: 'Management system',
    description:
      'Quality management system certification covering metal stamping, spray-coating parts and refrigeration fittings.',
    image: '/images/quality/iso9001-en.jpg',
    imageWidth: 160,
    imageHeight: 213,
  },
  {
    id: 'iso9001-cn',
    title: 'ISO 9001 Quality Management System Certificate',
    issuer: 'CQM · Chinese-language original',
    category: 'Management system',
    description:
      'The original-language edition of the same ISO 9001 certification, available for supplier audits.',
  },
  {
    id: 'production-licence',
    title: 'Industrial Production License',
    issuer: 'Issued to Jiangsu Yaguang Metal Products Co., Ltd.',
    category: 'Licence',
    description: 'Registration confirming authorized industrial production of our product scope.',
  },
  {
    id: 'aaa-credit',
    title: 'AAA Credit Enterprise Honors',
    issuer: 'Credit rating recognition',
    category: 'Credit',
    description: 'AAA-grade credit honors awarded to the company for trading and financial standing.',
  },
  {
    id: 'lg-honor',
    title: 'LG Electronics Partner Recognition',
    issuer: 'LG Electronics',
    category: 'Partner honor',
    description: 'Partner recognition presented by LG Electronics in appreciation of supply cooperation.',
  },
  {
    id: 'samsung-honor',
    title: 'Samsung Partner Recognition',
    issuer: 'Samsung',
    category: 'Partner honor',
    description: 'Partner recognition presented by Samsung in appreciation of supply cooperation.',
  },
  {
    id: 'midea-honor',
    title: 'Midea Partner Recognition',
    issuer: 'Midea',
    category: 'Partner honor',
    description: 'Partner recognition presented by Midea in appreciation of supply cooperation.',
  },
  {
    id: 'frestech-honor',
    title: 'Frestech Partner Recognition',
    issuer: 'Frestech',
    category: 'Partner honor',
    description: 'Partner recognition presented by Frestech in appreciation of supply cooperation.',
  },
]
