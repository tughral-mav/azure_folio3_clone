import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getCaptured, getMarketingSlugs, getFaq } from '@/lib/content';
import { CapturedRenderer } from '@/components/CapturedRenderer';
import type { InsertAfter } from '@/components/OrderedRenderer';
import { FdeFold } from '@/components/sections/FdeFold';
import { NOINDEX_PATHS } from '@/lib/noindex';

// SSG for marketing pages (per BLUEPRINT.md §1.3). Unknown paths 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return getMarketingSlugs();
}

/** Fallback description for pages the live site left without a meta description
 *  (an SEO improvement over the original): H1 + first substantive paragraph. */
function deriveDescription(page: NonNullable<ReturnType<typeof getCaptured>>, title: string): string {
  const h1 = page.sections.flatMap((s) => s.headings).find((h) => h.tag === 'h1')?.text ?? '';
  const para = page.sections.flatMap((s) => s.paragraphs).find((p) => p.length > 60) ?? '';
  const derived = `${h1}${h1 && para ? ' — ' : ''}${para}`.replace(/\s+/g, ' ').trim();
  // never empty — guarantees every page has a meta description
  return (derived || `${title} — Microsoft Azure cloud, data and AI services from Folio3, a Microsoft Solutions Partner.`).slice(0, 158);
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string[] }> }): Promise<Metadata> {
  const { slug } = await params;
  const page = getCaptured(slug.join('/'));
  if (!page) return {};
  const description = page.meta.description ?? deriveDescription(page, titleFromSlug(slug));
  // Captured titles sometimes already carry "| Folio3" branding; strip it so the
  // layout template ("%s | Folio3 Azure") doesn't double the brand up.
  const title = page.meta.title.replace(/\s*[|–—-]\s*Folio3(\s*Azure)?\s*$/i, '').trim() || page.meta.title;
  // per-page OG image (resolved against metadataBase) instead of the generic homepage hero
  const ogImage = page.meta.ogImage?.replace(/^https?:\/\/[^/]+/, '') || undefined;
  return {
    title,
    description,
    ...(NOINDEX_PATHS.has(`/${slug.join('/')}/`) ? { robots: { index: false, follow: true } } : {}),
    alternates: { canonical: `/${slug.join('/')}/` },
    openGraph: { title, description, type: 'website', url: `/${slug.join('/')}/`, ...(ogImage ? { images: [ogImage] } : {}) },
  };
}

/** Hub pages that the live site left as empty shells (no H1, no body). Each gets a real H1, a
 *  one-line intro and crawlable links to its existing child pages (SEO batch 1, approved). */
const HUBS: Record<string, { h1: string; intro: string; links: { label: string; href: string }[] }> = {
  'ai-agents': {
    h1: 'Azure AI Agents Built on Microsoft Copilot',
    intro: 'Explore the AI agents Folio3 builds on Microsoft Azure and Copilot. Each page explains what the agent does and how it works.',
    links: [
      { label: 'IT Asset Management Agent', href: '/ai-agents/it-asset-management-agent/' },
      { label: 'KubeMonitor Kubernetes Agent', href: '/ai-agents/kubemonitor-agent/' },
      { label: 'SmartExpense Agent', href: '/ai-agents/smartexpense-agent/' },
      { label: 'AI Ticketing and Customer Service Agent', href: '/ai-agents/ai-powered-ticketing-and-customer-service-agent/' },
      { label: 'Microsoft Fabric Data Agents', href: '/ai-agents/fabric-data-agents/' },
    ],
  },
  solution: {
    h1: 'Pre-Built Azure Solutions for Data, Reporting and Apps',
    intro: "Browse Folio3's pre-built solutions for Microsoft Azure, Power BI and Dynamics 365.",
    links: [
      { label: 'Pre-Built Reporting Dashboards', href: '/solution/pre-built-reporting-dashboards/' },
      { label: 'IntelliFabric Self-Service Analytics', href: '/solution/intellifabric/' },
      { label: 'Dynamics 365 CPQ Solution', href: '/solution/dynamics-365-cpq/' },
      { label: 'Employee Self-Service App', href: '/solution/folio3-employee-self-service-app/' },
    ],
  },
  copilotsolutions: {
    h1: 'Microsoft Copilot Solutions for Every Team',
    intro: 'Explore pre-built Copilot agents and use cases for finance, HR, retail and recruitment teams.',
    links: [
      { label: 'AI Scenario Library', href: '/ai-scenario-library/' },
      { label: 'Copilot in Finance', href: '/ai-scenario-library/finance/' },
      { label: 'Copilot for HR Teams', href: '/ai-scenario-library/human-resources/' },
      { label: 'Copilot in Retail', href: '/ai-scenario-library/copilot-in-retail/' },
      { label: 'Copilot for Recruitment', href: '/ai-powered-solutions/copilot-for-recruitment/' },
    ],
  },
};

function HubIntro({ hub }: { hub: (typeof HUBS)[string] }) {
  return (
    <section className="bg-surface-tint py-16 lg:py-20">
      <div className="container-x">
        <h1 className="max-w-3xl text-3xl font-bold leading-tight text-ink lg:text-5xl">{hub.h1}</h1>
        <p className="mt-4 max-w-2xl text-lg text-body">{hub.intro}</p>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {hub.links.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className="flex h-full items-center justify-between gap-3 rounded-xl border border-surface-line bg-white p-5 font-semibold text-ink shadow-card transition-colors hover:text-brand">
                {l.label}
                <span aria-hidden="true" className="text-brand">→</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

// Extra sections placed after a page's main service block (keyed by path, matched by section heading).
const INSERT_AFTER: Record<string, InsertAfter> = {
  'data-science-ai/microsoft-copilot-consulting': { heading: 'Our Comprehensive Microsoft Copilot Services', node: <FdeFold /> },
  'ai-powered-solutions': { heading: 'Our AI Services', node: <FdeFold /> },
  'azure-for-logistics-and-transport': { heading: 'Our Azure Services for Supply Chain Managers', node: <FdeFold /> },
  'azure-for-healthcare': { heading: 'Empowering Providers to Elevate Patient Care', node: <FdeFold /> },
  'azure-for-manufacturing': { heading: 'Powerful Azure Solutions for Your Manufacturing Business', node: <FdeFold /> },
  'azure-for-construction': { heading: 'Azure Solutions For Construction Managers', node: <FdeFold /> },
  'ai-powered-solutions/copilot-for-recruitment': { heading: 'Intelligent Sourcing & Screening', node: <FdeFold /> },
  'ai-agents/smartexpense-agent': { heading: 'Instant, Chat-Based Submission & AI Extraction', node: <FdeFold /> },
  'ai-agents/it-asset-management-agent': { heading: 'Conversational Tracking & Provisioning', node: <FdeFold /> },
  'ai-agents/kubemonitor-agent': { heading: 'Conversational Monitoring & Diagnostics', node: <FdeFold /> },
  'ai-agents/ai-powered-ticketing-and-customer-service-agent': { heading: 'Intelligent Intake & Triage', node: <FdeFold /> },
};

function titleFromSlug(slug: string[]) {
  return slug[slug.length - 1]
    .split('-')
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ')
    // Preserve all-caps tech acronyms that get flattened by generic title-case.
    .replace(/\bCpq\b/g, 'CPQ')
    .replace(/\bCrm\b/g, 'CRM')
    .replace(/\bErp\b/g, 'ERP');
}

export default async function MarketingPage({ params }: { params: Promise<{ slug: string[] }> }) {
  const { slug } = await params;
  const page = getCaptured(slug.join('/'));
  if (!page) notFound();
  const title = titleFromSlug(slug);

  // Per-page structured data (matches the live site's Yoast graph): WebPage + BreadcrumbList,
  // referencing the site-wide WebSite/Organization (in layout.tsx) by @id. Invisible to users —
  // pure machine-readable metadata for search engines and AI. Closes the parity gap where the
  // live emits these on every page but the clone previously only did on blog posts.
  const ORIGIN = 'https://azure.folio3.com';
  const pageUrl = `${ORIGIN}/${slug.join('/')}/`;
  const cleanTitle = page.meta.title.replace(/\s*[|–—-]\s*Folio3(\s*Azure)?\s*$/i, '').trim() || title;
  const description = page.meta.description ?? deriveDescription(page, title);
  const ogPath = page.meta.ogImage ? page.meta.ogImage.replace(/^https?:\/\/[^/]+/, '') : '';
  const ogImage = ogPath ? `${ORIGIN}${ogPath.startsWith('/') ? '' : '/'}${ogPath}` : undefined;
  // breadcrumb trail: Home » [parent segments…] » current page (mirrors the visible breadcrumb)
  const crumbName = cleanTitle.split(/\s[|–—-]\s/)[0].trim() || cleanTitle; // drop long SEO suffix for the trail
  const crumbs = [{ name: 'Home', url: `${ORIGIN}/` }];
  slug.forEach((seg, i) => {
    crumbs.push({
      name: i === slug.length - 1
        ? crumbName
        : seg.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase()).replace(/\bAi\b/g, 'AI').replace(/\bBi\b/g, 'BI').replace(/\bCpq\b/g, 'CPQ').replace(/\bCrm\b/g, 'CRM').replace(/\bErp\b/g, 'ERP'),
      url: `${ORIGIN}/${slug.slice(0, i + 1).join('/')}/`,
    });
  });
  const webPageLd = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': `${pageUrl}#webpage`,
    url: pageUrl,
    name: cleanTitle,
    description,
    isPartOf: { '@id': `${ORIGIN}/#website` },
    breadcrumb: { '@id': `${pageUrl}#breadcrumb` },
    inLanguage: 'en-US',
    ...(ogImage ? { primaryImageOfPage: { '@type': 'ImageObject', url: ogImage } } : {}),
  };
  const breadcrumbLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    '@id': `${pageUrl}#breadcrumb`,
    itemListElement: crumbs.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, item: c.url })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />
      {HUBS[slug.join('/')] && <HubIntro hub={HUBS[slug.join('/')]} />}
      <CapturedRenderer page={page} title={title} slug={slug[slug.length - 1]} faq={getFaq(slug.join('/'))} insertAfter={INSERT_AFTER[slug.join('/')]} />
    </>
  );
}
