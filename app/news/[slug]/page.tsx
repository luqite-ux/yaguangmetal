import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound, permanentRedirect } from 'next/navigation'
import { ArrowLeft } from 'lucide-react'
import { getArticlesData, resolveEntryRedirectSafe } from '@/lib/data-loader'
import { buildArticleSchema, buildBreadcrumbSchema, serializeJsonLd } from '@/lib/seo-schema'
import { company } from '@/lib/site'
import { buildCanonicalAndSocialMetadata } from '@/lib/site-content/site-content'

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const articles = await getArticlesData()
  const article = articles.find((a) => a.slug === slug)
  if (!article) return {}
  return buildCanonicalAndSocialMetadata({
    path: `/news/${article.slug}`,
    title: article.seoTitle || article.title,
    description: article.seoDescription || article.excerpt || article.title,
    image: article.featuredImage || undefined,
    type: 'article',
  })
}

export default async function NewsDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const articles = await getArticlesData()
  const article = articles.find((a) => a.slug === slug)
  if (!article) {
    const redirected = await resolveEntryRedirectSafe('article', slug)
    if (redirected && redirected !== slug) {
      permanentRedirect(`/news/${redirected}`)
    }
    notFound()
  }

  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: 'Home', url: `${company.url}/` },
    { name: 'News', url: `${company.url}/news` },
    { name: article.title, url: `${company.url}/news/${article.slug}` },
  ])
  const articleSchema = buildArticleSchema({
    headline: article.title,
    description: article.excerpt || article.seoDescription || article.title,
    url: `${company.url}/news/${article.slug}`,
    image: article.featuredImage || undefined,
    datePublished: article.publishedAt || undefined,
    dateModified: article.publishedAt || undefined,
    authorName: company.name,
    publisherName: company.name,
    publisherLogo: `${company.url}/images/brand/yaguang-logo.png`,
  })

  const paragraphs = article.content.split(/\n{2,}/).map((p) => p.trim()).filter(Boolean)

  return (
    <article className="bg-white py-16 lg:py-24">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(articleSchema) }} />
      <div className="mx-auto max-w-[920px] px-5 lg:px-8">
        <Link href="/news" className="inline-flex items-center gap-2 text-sm text-steel hover:text-ink">
          <ArrowLeft className="size-4" aria-hidden /> All technical articles
        </Link>

        {article.publishedAt && (
          <time dateTime={article.publishedAt} className="mt-8 block font-mono text-xs uppercase tracking-[0.14em] text-brand">
            {new Date(article.publishedAt).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
          </time>
        )}
        <h1 className="mt-3 text-balance text-3xl font-semibold leading-tight tracking-tight text-ink sm:text-4xl lg:text-5xl">
          {article.title}
        </h1>
        {article.excerpt && <p className="mt-5 text-lg leading-relaxed text-steel">{article.excerpt}</p>}

        {article.featuredImage && (
          <div className="relative mt-10 aspect-[16/9] overflow-hidden rounded-xl border border-hairline bg-white">
            <Image
              src={article.featuredImage}
              alt={article.title}
              fill
              priority
              sizes="(min-width:920px) 860px, 100vw"
              className="object-cover"
            />
          </div>
        )}

        <div className="mt-10 space-y-5 text-base leading-relaxed text-ink">
          {paragraphs.map((para, idx) => (
            <p key={idx}>{para}</p>
          ))}
        </div>
      </div>
    </article>
  )
}
