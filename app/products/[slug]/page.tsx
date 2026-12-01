import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft } from 'lucide-react'
import { AddToQuoteButton } from '@/components/product/add-to-quote-button'
import { ProductImage } from '@/components/product/product-image'
import { company } from '@/lib/site'
import { buildB2BProductSchema, buildBreadcrumbSchema, serializeJsonLd } from '@/lib/seo-schema'
import {
  formatDimsCm,
  formatDimsMm,
  formatWeight,
  getProduct,
  getSeries,
  materialLabels,
  products,
  productsInSeries,
} from '@/lib/products'

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const p = getProduct(slug)
  if (!p) return {}
  return {
    title: p.name,
    description: `${p.name}: ${formatDimsCm(p)}, ${formatWeight(p.weightG)}. OEM stamped part from Jiangsu Yaguang Metal Products.`,
  }
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const p = getProduct(slug)
  if (!p) notFound()
  const s = getSeries(p.series)
  const related = productsInSeries(p.series).filter((r) => r.slug !== p.slug).slice(0, 3)

  const rows: [string, string][] = [
    ['Series', s.title],
    ['Material', materialLabels[p.material]],
    ['Dimensions (L x W x H)', formatDimsCm(p)],
    ['Dimensions in millimeters', formatDimsMm(p)],
    ['Unit weight', formatWeight(p.weightG)],
    ['Dimensional tolerance', p.tolerance ?? '±0.2–0.3 mm'],
    ...(p.tube ? ([['Tube wall thickness', p.tube]] as [string, string][]) : []),
    ['Process', s.process],
    ['Minimum order quantity', '500 pcs'],
    ['Quality check', 'Order-based technical inspection & outgoing quality verification'],
  ]

  const productSchema = buildB2BProductSchema({
    name: p.name,
    sku: p.slug.toUpperCase(),
    url: `${company.url}/products/${p.slug}`,
    image: `${company.url}${p.image || s.image || '/images/products/ref-backplate.jpg'}`,
    brandName: company.short,
    manufacturerName: company.name,
    description: `${p.name} — ${s.blurb}`,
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

        <div className="mt-8 grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
          <ProductImage
            product={p}
            sizes="(min-width:1024px) 700px, 100vw"
            priority
            className="aspect-square rounded-lg border border-hairline lg:aspect-[4/3]"
          />
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-brand">{s.short}</p>
            <h1 className="mt-3 text-balance text-4xl font-semibold leading-[1.08] tracking-tight lg:text-5xl">{p.name}</h1>
            <p className="mt-5 text-base leading-relaxed text-steel">{s.blurb}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <AddToQuoteButton slug={p.slug} name={p.name} variant="full" />
              {p.configuratorPart && (
                <Link
                  href="/#configurator-3d"
                  className="inline-flex h-12 items-center rounded-full border border-slate-300 px-7 text-sm font-medium hover:border-ink"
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
