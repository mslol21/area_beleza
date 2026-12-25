import type { MetadataRoute } from 'next';

// Permite aos buscadores ler o noindex da demonstração; não anuncia sitemap.
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: '*', allow: '/' } };
}
