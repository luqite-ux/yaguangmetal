import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound, permanentRedirect } from 'next/navigation'
import { ArrowLeft, CheckCircle2 } from 'lucide-react'
import { AddToQuoteButton } from '@/components/product/add-to-quote-button'
import { ProductGallery } from '@/components/product/product-gallery'
import { ProductImage } from '@/components/product/product-image'
import { company } from '@/lib/site'
import { buildB2BProductSchema, buildBreadcrumbSchema, serializeJsonLd } from '@/lib/seo-schema'
import { buildCanonicalAndSocialMetadata } from '@/lib/site-content/site-content'
import {
  formatDimsCm,
  formatDimsMm,
  formatWeight,
  getProduct,
  getSeries,
  materialLabels,
  products as staticProducts,
  productsInSeries,
} from '@/lib/products'
import { getCategoriesData, getProductsData, getTenantSettingsData, resolveEntryRedirectSafe } from '@/lib/data-loader'

export function generateStaticParams() {
  return staticProducts.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const [products, settings] = await Promise.all([getProductsData(), getTenantSettingsData()])
  const p = getProduct(slug, products)
  if (!p) return {}
  const seoOverride = settings.productSeoOverrides?.[slug]
  const title = seoOverride?.title || p.name
  const description =
    seoOverride?.description ||
    `${p.name}: ${formatDimsCm(p)}, ${formatWeight(p.weightG)}. ${p.overview || 'OEM stamped part from Jiangsu Yaguang Metal Products.'}`
  return buildCanonicalAndSocialMetadata({
    path: `/products/${p.slug}`,
    title,
    description,
    image: p.images[0],
  })
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const [products, categories] = await Promise.all([getProductsData(), getCategoriesData()])
  const p = getProduct(slug, products)
  if (!p) {
    const redirected = await resolveEntryRedirectSafe('product', slug)
    if (redirected && redirected !== slug) {
      permanentRedirect(`/products/${redirected}`)
    }
    notFound()
  }
  const s = getSeries(p.series, categories)
  const related = productsInSeries(p.series, products).filter((r) => r.slug !== p.slug).slice(0, 3)

  const rows: [string, string][] = p.specsMap
    ? Object.entries(p.specsMap)
    : [
        ...(p.model ? ([['Model code', p.model]] as [string, string][]) : []),
        ['Series', s.title],
        ['Material', materialLabels[p.material]],
        ['Dimensions (L × W × H)', `${formatDimsCm(p)} (${formatDimsMm(p)})`],
        ['Unit weight', formatWeight(p.weightG)],
        ...(p.thickness ? ([['Thickness gauge', p.thickness]] as [string, string][]) : []),
        ['Dimensional tolerance', p.tolerance ?? '±0.2–0.3 mm'],
        ...(p.tube ? ([['Tube wall thickness', p.tube]] as [string, string][]) : []),
        ['Process', p.process || s.process],
        ...(p.finish ? ([['Surface & finish', p.finish]] as [string, string][]) : []),
        ['Minimum order quantity', p.moq ?? '500 pcs'],
        ['Quality verification', 'ISO 9001, RoHS, first-article CMM & outgoing batch inspection'],
      ]

  const productSchema = buildB2BProductSchema({
    name: p.name,
    sku: p.model || p.slug.toUpperCase(),
    url: `${company.url}/products/${p.slug}`,
    image: p.image,
    brandName: company.short,
    manufacturerName: company.name,
    description: p.overview || `${p.name} — ${s.blurb}`,
    category: s.title,
    additionalProperty: rows.map(([name, value]) => ({ name, value })),
  })
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: 'Home', url: `${company.url}/` },
    { name: 'Products', url: `${company.url}/products` },
    { name: p.name, url: `${company.url}/products/${p.slug}` },
  ])

  return (
    <div className="bg-white py-12 lg:py-20">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(productSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbSchema) }} />
      <div className="mx-auto max-w-[1320px] px-5 lg:px-8">
        <Link href="/products" className="inline-flex items-center gap-2 text-sm text-steel hover:text-ink">
          <ArrowLeft className="size-4" aria-hidden /> All products
        </Link>

        <div className="mt-8 grid gap-12 lg:grid-cols-[1.08fr_1fr] lg:gap-20">
          <ProductGallery images={p.images?.length ? p.images : [p.image]} name={p.name} />
          <div>
            <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.18em]">
              <span className="text-brand">{s.short}</span>
              {p.model && <span className="text-steel">· {p.model}</span>}
            </div>
            <h1 className="mt-3 text-balance text-4xl font-semibold leading-[1.08] tracking-tight lg:text-5xl">{p.name}</h1>
            <p className="mt-5 text-base leading-relaxed text-steel">{p.overview || s.blurb}</p>

            <div className="mt-8 flex flex-wrap gap-3">
              <AddToQuoteButton slug={p.slug} name={p.name} variant="full" />
              {p.configuratorPart && (
                <Link
                  href="/#configurator-3d"
                  className="inline-flex h-12 items-center rounded-full border border-neutral-300 px-7 text-sm font-medium hover:border-ink"
                >
                  Open in 3D configurator
                </Link>
              )}
            </div>

            <table className="mt-10 w-full border-y border-hairline text-left text-sm">
              <caption className="sr-only">{p.name} specifications</caption>
              <tbody>
                {rows.map(([k, v]) => (
                  <tr key={k} className="border-b border-hairline last:border-0">
                    <th scope="row" className="w-2/5 py-3 pr-4 align-top font-mono text-xs font-normal uppercase tracking-[0.08em] text-steel">
                      {k}
                    </th>
                    <td className="py-3 font-medium">{v}</td>
                  </tr>
                ))}
              </tbody>
            </table>

            {p.features?.length ? (
              <div className="mt-8 border-t border-hairline pt-6">
                <h2 className="font-mono text-xs uppercase tracking-[0.14em] text-steel">Engineering highlights</h2>
                <ul className="mt-4 space-y-2.5 text-sm text-ink">
                  {p.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-brand" aria-hidden />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}

            {p.applications?.length ? (
              <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-hairline pt-6">
                <span className="mr-1 font-mono text-[11px] uppercase tracking-[0.14em] text-steel">Applications:</span>
                {p.applications.map((app) => (
                  <span key={app} className="rounded-full border border-hairline bg-white px-3 py-1 text-xs text-ink">
                    {app}
                  </span>
                ))}
              </div>
            ) : null}
          </div>
        </div>

        {related.length > 0 && (
          <section aria-labelledby="related" className="mt-24">
            <h2 id="related" className="text-2xl font-semibold tracking-tight">
              More from {s.short}
            </h2>
            <ul className="mt-8 grid gap-8 sm:grid-cols-3">
              {related.map((r) => (
                <li key={r.slug}>
                  <Link href={`/products/${r.slug}`} className="group block">
                    <ProductImage
                      product={r}
                      sizes="(min-width:640px) 30vw, 100vw"
                      className="rounded-lg border border-hairline group-hover:border-ink"
                    />
                    <p className="mt-3 font-medium group-hover:text-brand">{r.name}</p>
                    <p className="font-mono text-xs text-steel">{formatDimsCm(r)}</p>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>
    </div>
  )
}
