import type { MetadataRoute } from 'next';
import { getBlogSlugs, getMarketingSlugs } from '@/lib/content';
import { NOINDEX_PATHS } from '@/lib/noindex';

const BASE = 'https://azure.folio3.com';

// Native sitemap — replaces Yoast's sitemap_index.xml, only real routes (no ghost CPTs).
export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date(); // build time — reflects last deploy/generation

  // bespoke routes that have their own app/ page (not produced by the generic renderer)
  const bespoke = [
    '/', '/services/', '/about-us/', '/contact-us/', '/industries/', '/blog/', '/case-studies/',
    '/azure-cloud-service/', '/azure-cloud/cloud-migration/', '/azure-data-analytics/', '/azure-managed-services/', '/managed-services/application-managed-services/', '/azure-for-retail/',
    '/microsoft-fabric-services/', '/microsoft-fabric-services/analytics-modernization-assessment/',
    '/microsoft-fabric-services/cloud-data-modernization/',
    '/solution/pre-built-reporting-dashboards/',
    '/solution/pre-built-reporting-dashboards/financial-forecasting/',
    '/solution/pre-built-reporting-dashboards/healthcare-data-analytics/',
    '/solution/pre-built-reporting-dashboards/retail-data-analytics/',
    '/ai-agents/fabric-data-agents/',
    '/forward-deployed-engineering/ai-pilot-to-production-assessment/',
    '/forward-deployed-engineering/',
    '/azure-cloud/azure-cost-management/',
    '/microsoft-power-platform-services/', '/ai-scenario-library/',
    '/case-studies/agentic-regulatory-compliance-assistant-document-portal/',
    '/case-studies/agentic-document-knowledge-workflow-and-compliance-solution/',
    '/case-studies/agentic-ap-automation-dynamics-365/',
  ];
  // every catch-all design page (so the sitemap covers the full site, not a hardcoded subset)
  const marketing = getMarketingSlugs().map((p) => `/${p.slug.join('/')}/`).filter((p) => !NOINDEX_PATHS.has(p));

  const staticRoutes = Array.from(new Set([...bespoke, ...marketing])).map((path) => ({
    url: `${BASE}${path}`,
    lastModified,
    changeFrequency: 'monthly' as const,
    priority: path === '/' ? 1 : 0.8,
  }));

  const posts = getBlogSlugs().map((slug) => ({
    url: `${BASE}/blog/${slug}/`,
    lastModified,
    changeFrequency: 'weekly' as const,
    priority: 0.6,
  }));

  return [...staticRoutes, ...posts];
}
