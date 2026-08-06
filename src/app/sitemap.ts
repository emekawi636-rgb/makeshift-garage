import { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: 'https://makeshiftgarage.com', lastModified: new Date(), changeFrequency: 'weekly', priority: 1 },
    { url: 'https://makeshiftgarage.com/about', lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
    { url: 'https://makeshiftgarage.com/services', lastModified: new Date(), changeFrequency: 'weekly', priority: 0.9 },
    { url: 'https://makeshiftgarage.com/services/oil-change', lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },
    { url: 'https://makeshiftgarage.com/services/brake-repair', lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },
    { url: 'https://makeshiftgarage.com/services/engine-diagnostics', lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },
    { url: 'https://makeshiftgarage.com/services/tire-services', lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },
    { url: 'https://makeshiftgarage.com/services/wheel-alignment', lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },
    { url: 'https://makeshiftgarage.com/services/suspension', lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },
    { url: 'https://makeshiftgarage.com/services/battery-replacement', lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },
    { url: 'https://makeshiftgarage.com/services/transmission-repair', lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },
    { url: 'https://makeshiftgarage.com/services/ac-service', lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },
    { url: 'https://makeshiftgarage.com/services/fleet-services', lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },
    { url: 'https://makeshiftgarage.com/gallery', lastModified: new Date(), changeFrequency: 'monthly', priority: 0.6 },
    { url: 'https://makeshiftgarage.com/testimonials', lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },
    { url: 'https://makeshiftgarage.com/faq', lastModified: new Date(), changeFrequency: 'monthly', priority: 0.6 },
    { url: 'https://makeshiftgarage.com/blog', lastModified: new Date(), changeFrequency: 'weekly', priority: 0.7 },
    { url: 'https://makeshiftgarage.com/contact', lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
    { url: 'https://makeshiftgarage.com/booking', lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
    { url: 'https://makeshiftgarage.com/privacy', lastModified: new Date(), changeFrequency: 'yearly', priority: 0.3 },
    { url: 'https://makeshiftgarage.com/terms', lastModified: new Date(), changeFrequency: 'yearly', priority: 0.3 },
  ]
}
