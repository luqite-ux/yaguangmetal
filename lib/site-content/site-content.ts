import 'server-only'
import type { Metadata } from 'next'
import { cache } from 'react'
import { cookies } from 'next/headers'
import { loadSiteSnapshot, type AdapterConfig, type SiteSnapshot } from './transport'
import { PREVIEW_COOKIE } from './preview-protection'
import { company, heroBanners } from '@/lib/site'

export { PREVIEW_COOKIE }

export function adapterConfig(): AdapterConfig {
  const adminUrl = process.env.NEXT_PUBLIC_ADMIN_URL?.trim() || 'https://admin.globle-trade.com'
  const tenantId = process.env.NEXT_PUBLIC_TENANT_ID?.trim()
  const domain = process.env.SITE_CONTENT_DOMAIN?.trim() || 'yaguangmetal.com'
  const integrationKey = process.env.SITE_CONTENT_INTEGRATION_KEY?.trim()
  if (!tenantId || !domain || !integrationKey) throw new Error('Site content adapter is not configured')
  return { adminUrl, tenantId, domain, integrationKey }
}

export const getSiteContent = cache(async (locale: string): Promise<SiteSnapshot | null> => {
  const session = (await cookies()).get(PREVIEW_COOKIE)?.value ?? null
  return loadSiteSnapshot(adapterConfig(), locale, session)
})

export const getSiteContentSafe = cache(async (locale: string): Promise<SiteSnapshot | null> => {
  try {
    return await getSiteContent(locale)
  } catch {
    return null
  }
})

/** Builds canonical, Open Graph, and Twitter metadata using the verified formal domain. */
export function buildCanonicalAndSocialMetadata({
  path,
  title,
  description,
  image,
  type = 'website',
  preview = false,
}: {
  path: string
  title?: string
  description?: string
  image?: string
  type?: 'website' | 'article'
  preview?: boolean
}): Metadata {
  const baseUrl = company.url.replace(/\/+$/, '')
  const canonical = path === '/' ? `${baseUrl}/` : `${baseUrl}${path.startsWith('/') ? path : `/${path}`}`
  const resolvedImage = image && /^https?:\/\//i.test(image) ? image : heroBanners[0]
  const ogTitle = title || company.short
  const ogDescription = description || 'Precision metal stamping and OEM appliance hardware since 1988.'

  return {
    ...(title ? { title } : {}),
    ...(description ? { description } : {}),
    alternates: { canonical },
    openGraph: {
      title: ogTitle,
      description: ogDescription,
      type,
      url: canonical,
      siteName: company.name,
      images: [{ url: resolvedImage, alt: ogTitle }],
    },
    twitter: {
      card: 'summary_large_image',
      title: ogTitle,
      description: ogDescription,
      images: [resolvedImage],
    },
    ...(preview ? { robots: { index: false, follow: false } } : {}),
  }
}

export async function siteContentMetadata(
  path: string,
  locale: string,
  defaults?: { title?: string; description?: string; image?: string; type?: 'website' | 'article' },
): Promise<Metadata> {
  const snapshot = await getSiteContentSafe(locale)
  const page = snapshot?.pages.find((p) => p.path === path)
  const seo = page?.modules.find((m) => m.type === 'seo')?.values
  const preview = Boolean((await cookies()).get(PREVIEW_COOKIE)?.value)
  const title = typeof seo?.title === 'string' && seo.title ? seo.title : defaults?.title
  const description = typeof seo?.description === 'string' && seo.description ? seo.description : defaults?.description
  return buildCanonicalAndSocialMetadata({
    path,
    title,
    description,
    image: defaults?.image,
    type: defaults?.type,
    preview,
  })
}
