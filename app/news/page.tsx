import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, Newspaper } from 'lucide-react'
import { SectionHeading } from '@/components/site/section-heading'
import { getArticlesData } from '@/lib/data-loader'
import { getSiteContentSafe, siteContentMetadata } from '@/lib/site-content/site-content'

export async function generateMetadata(): Promise<Metadata> {
  const override = await siteContentMetadata('/news', 'en')
  return {
    title: 'News',
    description: 'Technical stamping guides, metallurgy updates, and verified announcements from Jiangsu Yaguang Metal Products Co., Ltd.',
    ...override,
  }
}

export default async function NewsPage() {
  const [articles, snapshot] = await Promise.all([getArticlesData(), getSiteContentSafe('en')])

  const body = (
    <div className="bg-white py-16 lg:py-24">
      <div className="mx-auto max-w-[1320px] px-5 lg:px-8">
        <SectionHeading
          as="h1"
          eyebrow="News"
          title="Engineering updates & technical dispatches."
          description="Official capability announcements, stamping process guides, and quality updates published from our enterprise portal."
        />

        {articles.length === 0 ? (
          <div className="mt-16 rounded-xl border border-hairline bg-white p-10 text-center sm:p-16">
            <div className="mx-auto flex size-12 items-center justify-center rounded-full border border-hairline text-steel">
              <Newspaper className="size-5" aria-hidden />
            </div>
            <h2 className="mt-5 text-xl font-semibold tracking-tight text-ink">No technical bulletins published yet</h2>
            <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-steel">
              Published articles from the enterprise portal will appear here automatically. In the meantime, browse our 20 canonical metal stamping assemblies or request capability specifications directly.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link
                href="/products"
                className="inline-flex h-11 items-center gap-2 rounded-full border border-ink px-6 text-sm font-medium text-ink transition-colors hover:bg-ink hover:text-white"
              >
                Browse Products <ArrowRight className="size-4" aria-hidden />
              </Link>
              <a
                href="#rfq-form"
                className="inline-flex h-11 items-center gap-2 rounded-full bg-brand px-6 text-sm font-medium text-white transition-colors hover:bg-brand-dark"
              >
                Request Technical Brief
              </a>
            </div>
          </div>
        ) : (
          <ul className="mt-14 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {articles.map((article) => (
              <li key={article.id} className="h-full">
                <Link
                  href={`/news/${article.slug}`}
                  className="flex h-full flex-col overflow-hidden rounded-xl border border-hairline bg-white transition-colors hover:border-ink"
                >
                  <div className="relative aspect-[16/9] w-full bg-white">
                    {article.featuredImage ? (
                      <Image
                        src={article.featuredImage}
                        alt={article.title}
                        fill
                        sizes="(min-width:1024px) 400px, (min-width:768px) 45vw, 100vw"
                        className="object-cover"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center border-b border-hairline text-steel">
                        <Newspaper className="size-8" aria-hidden />
                      </div>
                    )}
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    {article.publishedAt && (
                      <time dateTime={article.publishedAt} className="font-mono text-[11px] uppercase tracking-[0.12em] text-brand">
                        {new Date(article.publishedAt).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })}
                      </time>
                    )}
                    <h2 className="mt-2 line-clamp-2 text-lg font-semibold leading-snug text-ink">{article.title}</h2>
                    {article.excerpt && <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-steel">{article.excerpt}</p>}
                    <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-medium text-brand">
                      Read article <ArrowRight className="size-4" aria-hidden />
                    </span>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  )

  return snapshot ? <div data-hq-content-version={snapshot.version}>{body}</div> : body
}
