import type { Language } from '@/lib/types';

export const languages = ['es', 'en', 'ca'] as const;
export const siteUrl = new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://guidollaurado.vercel.app');
export const contactEmail = 'guido.llaurado@gmail.com';
export const whatsappUrl = 'https://wa.me/34675497068';
export const linkedinUrl = 'https://www.linkedin.com/in/guidoll/';

export type SitePage = 'home' | 'web' | 'privacy';

export function sitePath(locale: Language, page: SitePage = 'home') {
  const prefix = locale === 'es' ? '' : `/${locale}`;
  if (page === 'home') return prefix || '/';
  if (page === 'privacy' && locale === 'es') return '/privacidad';
  return `${prefix}/${page}`;
}

export function whatsappLink(message: string) {
  return `${whatsappUrl}?text=${encodeURIComponent(message)}`;
}
