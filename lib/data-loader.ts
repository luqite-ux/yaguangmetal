import 'server-only'
import { cache } from 'react'
import { unstable_cache } from 'next/cache'
import { createClient } from '@supabase/supabase-js'
import {
  CATEGORY_SLUG_TO_SERIES,
  products as fallbackProducts,
  series as fallbackSeries,
  type Product,
  type Series,
  type SeriesId,
} from '@/lib/products'
import {
  certificates as fallbackCertificates,
  oemCases as fallbackCases,
  type Certificate,
  type OemCase,
} from '@/lib/cases'
import {
  company as fallbackCompany,
  equipmentShowcase as fallbackEquipment,
  faqEntries as fallbackFaqs,
  heroBanners as fallbackBanners,
  plants as fallbackPlants,
  qcShowcase as fallbackQc,
  type FaqEntry,
} from '@/lib/site'
import { loadEntryRedirect } from '@/lib/site-content/transport'

const BANNED_TERM_RE = /\bwarrant(?:y|ies)\b|\bguarantee(?:d|s)?\b|质保|保修|质量保证/i
const CJK_RE = /[\u4e00-\u9fff]/

function hasUnsafeEnglishText(value: unknown): boolean {
  if (!value) return false
  const s = typeof value === 'string' ? value : JSON.stringify(value)
  return BANNED_TERM_RE.test(s) || CJK_RE.test(s)
}

function getPublicReader() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim()
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim()
  const tenantId = process.env.NEXT_PUBLIC_TENANT_ID?.trim()
  if (!url || !key || !tenantId) return null
  const db = createClient(url, key, {
    auth: { persistSession: false, autoRefreshToken: false },
    global: {
      fetch: (input, init) =>
        fetch(input, {
          ...init,
          signal: init?.signal ?? AbortSignal.timeout(3000),
        }),
    },
  })
  return { db, tenantId }
}

export interface ArticleRecord {
  id: string
  slug: string
  title: string
  excerpt: string
  content: string
  featuredImage: string | null
  publishedAt: string | null
  seoTitle?: string
  seoDescription?: string
}

export interface TenantSettingsSnapshot {
  legalNameEn: string
  brandShort: string
  domain: string
  email: string
  phone: string
  address: string
  logoUrl: string | null
  faviconUrl: string | null
  banners: string[]
  certificates: Certificate[]
  cases: OemCase[]
  equipment: { title: string; group: string; image: string }[]
  qcGallery: { title: string; image: string }[]
  branches: typeof fallbackPlants
  faqs: FaqEntry[]
  productSeoOverrides: Record<string, { title?: string; description?: string }>
  articleOrder: string[]
}

const fetchTenantSettingsCached = unstable_cache(
  async (): Promise<TenantSettingsSnapshot> => {
    const defaults: TenantSettingsSnapshot = {
      legalNameEn: fallbackCompany.name,
      brandShort: fallbackCompany.short,
      domain: fallbackCompany.domain,
      email: fallbackCompany.email,
      phone: fallbackCompany.phone,
      address: fallbackCompany.address,
      logoUrl: null,
      faviconUrl: null,
      banners: [...fallbackBanners],
      certificates: fallbackCertificates,
      cases: fallbackCases,
      equipment: [...fallbackEquipment],
      qcGallery: [...fallbackQc],
      branches: fallbackPlants,
      faqs: fallbackFaqs,
      productSeoOverrides: {},
      articleOrder: [],
    }
    const reader = getPublicReader()
    if (!reader) return defaults
    try {
      const { data } = await reader.db
        .from('tenants')
        .select('domain,logo_url,favicon_url,contact_email,contact_phone,contact_address_i18n,extra_settings')
        .eq('id', reader.tenantId)
        .maybeSingle()
      if (!data) return defaults
      const extra = (data.extra_settings ?? {}) as Record<string, unknown>
      const rawEnName = typeof extra.official_english_name === 'string' && !hasUnsafeEnglishText(extra.official_english_name)
        ? extra.official_english_name
        : defaults.legalNameEn
      const addrEn =
        typeof (data.contact_address_i18n as Record<string, unknown> | null)?.en === 'string' &&
        !hasUnsafeEnglishText((data.contact_address_i18n as Record<string, unknown>).en)
          ? String((data.contact_address_i18n as Record<string, unknown>).en)
          : defaults.address
      const certsRaw = Array.isArray(extra.certificates)
        ? (extra.certificates as Array<Record<string, unknown>>)
            .filter((c) => typeof c?.imageUrl === 'string' && typeof c?.title === 'string' && !hasUnsafeEnglishText(c))
            .map((c) => ({
              id: String(c.id ?? c.code ?? 'cert'),
              title: String(c.title),
              issuer: String(c.issuer ?? 'Verified Authority'),
              year: typeof c.year === 'string' ? c.year : undefined,
              category: (['Management system', 'Licence', 'Credit', 'Partner honor'].includes(String(c.category))
                ? String(c.category)
                : String(c.category ?? '').toLowerCase().includes('credit')
                  ? 'Credit'
                  : String(c.category ?? '').toLowerCase().includes('permit') || String(c.category ?? '').toLowerCase().includes('licence')
                    ? 'Licence'
                    : String(c.category ?? '').toLowerCase().includes('system')
                      ? 'Management system'
                      : 'Partner honor') as Certificate['category'],
              description: String(c.summary ?? c.description ?? ''),
              image: String(c.imageUrl),
            }))
        : []
      const faqsRaw = Array.isArray(extra.faqs)
        ? (extra.faqs as Array<Record<string, unknown>>)
            .filter((f) => typeof f?.q === 'string' && typeof f?.a === 'string' && !hasUnsafeEnglishText(f))
            .map((f) => ({
              group: String(f.group ?? 'General'),
              q: String(f.q),
              a: String(f.a),
            }))
        : []
      return {
        ...defaults,
        legalNameEn: rawEnName,
        domain: typeof data.domain === 'string' && data.domain.trim() ? data.domain.trim() : defaults.domain,
        email: typeof data.contact_email === 'string' && data.contact_email.includes('@') ? data.contact_email : defaults.email,
        phone: typeof data.contact_phone === 'string' && data.contact_phone.trim() ? data.contact_phone : defaults.phone,
        address: addrEn,
        logoUrl: typeof data.logo_url === 'string' ? data.logo_url : null,
        faviconUrl: typeof data.favicon_url === 'string' ? data.favicon_url : null,
        banners:
          Array.isArray(extra.banners) && extra.banners.every((x) => typeof x === 'string') && extra.banners.length
            ? (extra.banners as string[])
            : defaults.banners,
        certificates: certsRaw.length >= 10 ? certsRaw : defaults.certificates,
        faqs: faqsRaw.length >= 4 ? faqsRaw : defaults.faqs,
        productSeoOverrides:
          extra.product_seo && typeof extra.product_seo === 'object'
            ? (extra.product_seo as Record<string, { title?: string; description?: string }>)
            : {},
        articleOrder: Array.isArray(extra.article_order)
          ? (extra.article_order as unknown[]).filter((x): x is string => typeof x === 'string')
          : [],
      }
    } catch {
      return defaults
    }
  },
  ['yaguang-tenant-settings-v2'],
  { revalidate: 60 },
)

const fetchCategoriesCached = unstable_cache(
  async (): Promise<Series[]> => {
    const reader = getPublicReader()
    if (!reader) return fallbackSeries
    try {
      const { data } = await reader.db
        .from('product_categories')
        .select('slug,name,name_en,name_i18n,description,description_en,description_i18n,sort_order,is_active,extra_data')
        .eq('tenant_id', reader.tenantId)
        .eq('is_active', true)
        .order('sort_order', { ascending: true })
      if (!data?.length) return fallbackSeries
      return data.map((row) => {
        const sid: SeriesId = CATEGORY_SLUG_TO_SERIES[row.slug] ?? 'refrigerator'
        const fb = fallbackSeries.find((s) => s.id === sid) ?? fallbackSeries[0]
        const nameI18n = (row.name_i18n ?? {}) as Record<string, unknown>
        const descI18n = (row.description_i18n ?? {}) as Record<string, unknown>
        const rawTitle = String(nameI18n.en ?? row.name_en ?? row.name ?? fb.title)
        const rawDesc = String(descI18n.en ?? row.description_en ?? row.description ?? fb.blurb)
        const extra = (row.extra_data ?? {}) as Record<string, unknown>
        return {
          ...fb,
          categorySlug: row.slug || fb.categorySlug,
          title: hasUnsafeEnglishText(rawTitle) ? fb.title : rawTitle,
          blurb: hasUnsafeEnglishText(rawDesc) ? fb.blurb : rawDesc,
          image: typeof extra.image_url === 'string' ? extra.image_url : fb.image,
        }
      })
    } catch {
      return fallbackSeries
    }
  },
  ['yaguang-categories-v2'],
  { revalidate: 60 },
)

const fetchProductsCached = unstable_cache(
  async (): Promise<Product[]> => {
    const reader = getPublicReader()
    if (!reader) return fallbackProducts
    try {
      const { data } = await reader.db
        .from('products')
        .select(
          'slug,model,category,category_slug,name,name_en,name_i18n,overview,overview_en,overview_i18n,description_en,description_i18n,features_i18n,applications_i18n,advantages_i18n,specs,image_url,sort_order,is_active,extra_data',
        )
        .eq('tenant_id', reader.tenantId)
        .eq('is_active', true)
        .order('sort_order', { ascending: true })
      if (!data?.length) return fallbackProducts
      const fbMap = new Map(fallbackProducts.map((p) => [p.slug, p]))
      return data
        .map((row): Product | null => {
          const slug = String(row.slug || '')
          if (!slug) return null
          const fb = fbMap.get(slug)
          const extra = (row.extra_data ?? {}) as Record<string, unknown>
          const nameI18n = (row.name_i18n ?? {}) as Record<string, unknown>
          const ovI18n = (row.overview_i18n ?? {}) as Record<string, unknown>
          const fI18n = (row.features_i18n ?? {}) as Record<string, unknown>
          const appI18n = (row.applications_i18n ?? {}) as Record<string, unknown>
          const advI18n = (row.advantages_i18n ?? {}) as Record<string, unknown>
          const rawName = String(nameI18n.en ?? row.name_en ?? row.name ?? fb?.name ?? slug)
          const rawOv = String(ovI18n.en ?? row.overview_en ?? row.overview ?? fb?.overview ?? '')
          const sid: SeriesId = CATEGORY_SLUG_TO_SERIES[String(row.category_slug ?? row.category ?? fb?.series ?? 'refrigerator')] ?? 'refrigerator'
          const imgsRaw = Array.isArray(extra.images) ? (extra.images as unknown[]).filter((x): x is string => typeof x === 'string') : []
          const primaryImg = typeof row.image_url === 'string' && row.image_url ? row.image_url : imgsRaw[0] ?? fb?.image ?? fallbackProducts[0].image
          const images = imgsRaw.length ? imgsRaw : fb?.images ?? [primaryImg]
          const dims =
            Array.isArray(extra.dims_cm) && extra.dims_cm.length === 3
              ? (extra.dims_cm.map((n) => Number(n)) as [number, number, number])
              : fb?.dimsCm ?? ([50, 20, 5] as [number, number, number])
          const weightG = typeof extra.weight_g === 'number' ? extra.weight_g : fb?.weightG ?? 500
          const specsObj = row.specs && typeof row.specs === 'object' ? (row.specs as Record<string, string>) : undefined
          const cleanSpecs: Record<string, string> | undefined =
            specsObj && !hasUnsafeEnglishText(specsObj) ? specsObj : undefined

          return {
            slug,
            model: typeof row.model === 'string' ? row.model : fb?.model,
            name: hasUnsafeEnglishText(rawName) ? (fb?.name ?? slug) : rawName,
            series: sid,
            material: extra.material_class === 'aluminum' || sid === 'aluminum' ? 'aluminum' : 'steel',
            dimsCm: dims,
            weightG,
            tolerance: typeof extra.tolerance === 'string' ? extra.tolerance : fb?.tolerance,
            thickness: typeof extra.thickness === 'string' ? extra.thickness : fb?.thickness,
            tube: fb?.tube,
            finish: typeof extra.finish === 'string' ? extra.finish : fb?.finish,
            moq: typeof extra.moq === 'string' ? extra.moq : fb?.moq ?? '500 pcs',
            overview: hasUnsafeEnglishText(rawOv) ? fb?.overview : rawOv,
            process: fb?.process,
            features:
              Array.isArray(fI18n.en) && !hasUnsafeEnglishText(fI18n.en)
                ? (fI18n.en as string[])
                : fb?.features,
            applications:
              Array.isArray(appI18n.en) && !hasUnsafeEnglishText(appI18n.en)
                ? (appI18n.en as string[])
                : fb?.applications,
            advantages:
              Array.isArray(advI18n.en) && !hasUnsafeEnglishText(advI18n.en)
                ? (advI18n.en as string[])
                : fb?.advantages,
            specsMap: cleanSpecs,
            image: primaryImg,
            images,
            configuratorPart:
              (extra.configurator_part as Product['configuratorPart']) ?? fb?.configuratorPart,
          } satisfies Product
        })
        .filter((x): x is Product => x !== null)
    } catch {
      return fallbackProducts
    }
  },
  ['yaguang-products-v2'],
  { revalidate: 60 },
)

const fetchArticlesCached = unstable_cache(
  async (): Promise<ArticleRecord[]> => {
    const reader = getPublicReader()
    if (!reader) return []
    try {
      const { data } = await reader.db
        .from('articles')
        .select('id,slug,title,title_en,title_i18n,excerpt,excerpt_en,excerpt_i18n,content,content_en,content_i18n,featured_image,seo_title,seo_description,published_at,sort_order')
        .eq('tenant_id', reader.tenantId)
        .eq('is_published', true)
        .is('archived_at', null)
        .order('sort_order', { ascending: true })
        .order('published_at', { ascending: false })
      if (!data?.length) return []
      return data
        .map((row): ArticleRecord | null => {
          const titleI18n = (row.title_i18n ?? {}) as Record<string, unknown>
          const excerptI18n = (row.excerpt_i18n ?? {}) as Record<string, unknown>
          const contentI18n = (row.content_i18n ?? {}) as Record<string, unknown>
          const title = String(titleI18n.en ?? row.title_en ?? row.title ?? '')
          const excerpt = String(excerptI18n.en ?? row.excerpt_en ?? row.excerpt ?? '')
          const content = String(contentI18n.en ?? row.content_en ?? row.content ?? '')
          if (!title || hasUnsafeEnglishText({ title, excerpt, content })) return null
          return {
            id: String(row.id),
            slug: String(row.slug),
            title,
            excerpt,
            content,
            featuredImage: typeof row.featured_image === 'string' && row.featured_image ? row.featured_image : null,
            publishedAt: typeof row.published_at === 'string' ? row.published_at : null,
            seoTitle: typeof row.seo_title === 'string' && !hasUnsafeEnglishText(row.seo_title) ? row.seo_title : undefined,
            seoDescription:
              typeof row.seo_description === 'string' && !hasUnsafeEnglishText(row.seo_description) ? row.seo_description : undefined,
          } satisfies ArticleRecord
        })
        .filter((x): x is ArticleRecord => x !== null)
    } catch {
      return []
    }
  },
  ['yaguang-articles-v1'],
  { revalidate: 60 },
)

export const getTenantSettingsData = cache(fetchTenantSettingsCached)
export const getCategoriesData = cache(fetchCategoriesCached)
export const getProductsData = cache(fetchProductsCached)
export const getArticlesData = cache(async () => {
  const [articles, settings] = await Promise.all([fetchArticlesCached(), getTenantSettingsData()])
  if (!settings.articleOrder.length) return articles
  const orderMap = new Map(settings.articleOrder.map((id, idx) => [id, idx]))
  return [...articles].sort((a, b) => (orderMap.get(a.id) ?? 9999) - (orderMap.get(b.id) ?? 9999))
})

export async function resolveEntryRedirectSafe(kind: 'product' | 'article', slug: string): Promise<string | null> {
  const tenantId = process.env.NEXT_PUBLIC_TENANT_ID?.trim()
  const adminUrl = process.env.NEXT_PUBLIC_ADMIN_URL?.trim() || 'https://admin.globle-trade.com'
  const domain = process.env.SITE_CONTENT_DOMAIN?.trim() || 'yaguangmetal.com'
  const key = process.env.SITE_CONTENT_INTEGRATION_KEY?.trim()
  if (!tenantId || !key) return null
  try {
    return await loadEntryRedirect({ adminUrl, tenantId, domain, integrationKey: key }, kind, slug)
  } catch {
    return null
  }
}
