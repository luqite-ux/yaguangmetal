import type { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/admin/', '/api/', '/service-expired', '/thank-you', '/thank-you/'],
      },
    ],
    sitemap: 'https://yaguangmetal.com/sitemap.xml',
  }
}
