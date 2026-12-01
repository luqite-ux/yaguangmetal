import { HeroCarousel, type HeroOverride } from '@/components/home/hero-carousel'
import { Configurator } from '@/components/configurator/configurator'
import {
  CapabilityBand,
  CasesPreview,
  CertificatesBand,
  SeriesShowcase,
  StatsBand,
  ToolingMetrologyBand,
  WorkflowFaqBand,
} from '@/components/home/home-sections'
import { getCategoriesData, getProductsData, getTenantSettingsData } from '@/lib/data-loader'
import { getSiteContentSafe, siteContentMetadata } from '@/lib/site-content/site-content'
import { siteTypographyStyle } from '@/lib/site-content/typography'

export async function generateMetadata() {
  return siteContentMetadata('/', 'en', {
    title: 'Yaguang Metal | Precision Metal Stamping OEM Since 1988',
    description:
      'OEM precision metal stamping, roll-forming, and powder-coated appliance assemblies since 1988 across 50,000 m² and 300+ machines.',
  })
}

export default async function HomePage() {
  const [settings, seriesList, productList, snapshot] = await Promise.all([
    getTenantSettingsData(),
    getCategoriesData(),
    getProductsData(),
    getSiteContentSafe('en'),
  ])

  const homePage = snapshot?.pages.find((p) => p.path === '/')
  const heroMod = homePage?.modules.find((m) => m.key === 'hero')
  const heroVals = (heroMod?.values ?? {}) as Record<string, unknown>
  const heroOverride: HeroOverride | undefined = heroMod
    ? {
        eyebrow: typeof heroVals.eyebrow === 'string' ? heroVals.eyebrow : undefined,
        title: typeof heroVals.title === 'string' ? heroVals.title : undefined,
        body: typeof heroVals.body === 'string' ? heroVals.body : undefined,
        primary_label: typeof heroVals.primary_label === 'string' ? heroVals.primary_label : undefined,
        secondary_label: typeof heroVals.secondary_label === 'string' ? heroVals.secondary_label : undefined,
        titleStyle: siteTypographyStyle(heroMod.styles, 'title', { 'site-sans': 'var(--font-geist-sans)' }),
      }
    : undefined

  const content = (
    <>
      <HeroCarousel banners={settings.banners} heroOverride={heroOverride} />
      <Configurator />
      <StatsBand />
      <SeriesShowcase seriesList={seriesList} productList={productList} />
      <ToolingMetrologyBand />
      <CapabilityBand />
      <CasesPreview cases={settings.cases} />
      <CertificatesBand certs={settings.certificates} />
      <WorkflowFaqBand faqs={settings.faqs.slice(0, 4)} />
    </>
  )

  return snapshot ? <div data-hq-content-version={snapshot.version}>{content}</div> : content
}
