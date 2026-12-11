import type { MetadataRoute } from 'next';
import { languages, sitePath, siteUrl } from '@/lib/site';

export default function sitemap(): MetadataRoute.Sitemap {
  return (['home', 'web'] as const).flatMap((page) => {
    const alternates = {
      languages: Object.fromEntries(languages.map((locale) => [locale, new URL(sitePath(locale, page), siteUrl).href])),
    };
    return languages.map((locale) => ({
      url: new URL(sitePath(locale, page), siteUrl).href,
      alternates,
    }));
  });
}
