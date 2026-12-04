import fs from 'node:fs'
import path from 'node:path'

const root = process.cwd()
const mediaSrc = fs.readFileSync(path.join(root, 'lib', 'media-r2.ts'), 'utf8')
const casesSrc = fs.readFileSync(path.join(root, 'lib', 'cases.ts'), 'utf8')

// 1. Every products/* entry in R2_MEDIA must point to a -v2-[12].jpg URL
const productEntries = [...mediaSrc.matchAll(/"(products\/[^"]+)":\s*"([^"]+)"/g)]
if (productEntries.length !== 40) {
  throw new Error(`Expected 40 product entries in lib/media-r2.ts, found ${productEntries.length}`)
}
const staleProducts = productEntries.filter(([, , url]) => !/-v2-[12]\.jpg$/.test(url))
if (staleProducts.length > 0) {
  throw new Error(`Found stale non-v2 product URLs: ${staleProducts.map(([_, k]) => k).join(', ')}`)
}

// 2. oemCases section (before export const certificates) must not reference LG award banner or uncleaned samsung-3
const oemCasesSection = casesSrc.split('export const certificates')[0]
if (oemCasesSection.includes('17-lg-cost-competitiveness-1st.jpg')) {
  throw new Error('oemCases still references certificates/17-lg-cost-competitiveness-1st.jpg')
}
if (oemCasesSection.includes('samsung-wire-evaporator-3.jpg')) {
  throw new Error('oemCases still references uncleaned samsung-wire-evaporator-3.jpg')
}
if (oemCasesSection.includes('13-frestech-key-supplier-2006.jpg')) {
  throw new Error('oemCases still references certificates/13-frestech-key-supplier-2006.jpg')
}
if (oemCasesSection.includes('haier-4703-top-beam-stamped-hd.jpg')) {
  throw new Error('oemCases still references off-white haier-4703-top-beam-stamped-hd.jpg')
}

console.log(`PASS verify-product-media: ${productEntries.length}/40 product URLs on -v2, oemCases LG award removed.`)
