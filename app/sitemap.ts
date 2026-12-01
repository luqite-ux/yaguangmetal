import type { MetadataRoute } from 'next'
import { getArticlesData, getProductsData } from '@/lib/data-loader'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = 'https://yaguangmetal.com'
  const lastModified = new Date()
  const [products, articles] = await Promise.all([getProductsData(), getArticlesData()])

  const staticRoutes = ['', '/products', '/cases', '/quality', '/about', '/faq', '/news', '/contact']

  return [
    ...staticRoutes.map((route) => ({
      url: `${base}${route || '/'}`,
      lastModified,
      changeFrequency: 'weekly' as const,
      priority: route === '' ? 1.0 : 0.8,
    })),
    ...products.map((product) => ({
      url: `${base}/products/${product.slug}`,
      lastModified,
      changeFrequency: 'weekly' as const,
      priority: 0.7,
    })),
    ...articles.map((article) => ({
      url: `${base}/news/${article.slug}`,
      lastModified: article.publishedAt ? new Date(article.publishedAt) : lastModified,
      changeFrequency: 'monthly' as const,
      priority: 0.6,
    })),
  ]
}
