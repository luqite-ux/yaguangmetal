import type { MetadataRoute } from 'next'
import { products } from '@/lib/products'

export default function sitemap(): MetadataRoute.Sitemap {
  const base = 'https://yaguangmetal.com'
  const lastModified = new Date()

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
  ]
}
