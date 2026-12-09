const ORIGIN = 'https://azure.folio3.com';
const ORG_ID = `${ORIGIN}/#organization`;

export type ServiceSchema = {
  name: string;
  serviceType: string;
  /** defaults to the page description */
  description?: string;
  audience?: string;
};

/**
 * Per-page structured data for hand-built pages: a WebPage (or a subtype) and a BreadcrumbList,
 * linked by @id to the site-wide Organization/WebSite in layout.tsx, plus an optional Service
 * offered by Folio3 Azure. `crumbs` are the visible names of each path segment after Home.
 */
export function PageSchema({
  path,
  name,
  description,
  crumbs,
  type = 'WebPage',
  service,
  extra = [],
}: {
  path: string;
  name: string;
  description: string;
  crumbs: string[];
  type?: 'WebPage' | 'CollectionPage' | 'ContactPage' | 'AboutPage';
  service?: ServiceSchema;
  extra?: Record<string, unknown>[];
}) {
  const url = `${ORIGIN}${path}`;
  const segs = path.split('/').filter(Boolean);
  const trail = [
    { name: 'Home', item: `${ORIGIN}/` },
    ...segs.map((_, i) => ({ name: crumbs[i] ?? segs[i], item: `${ORIGIN}/${segs.slice(0, i + 1).join('/')}/` })),
  ];
  const graph: Record<string, unknown>[] = [
    {
      '@type': type,
      '@id': `${url}#webpage`,
      url,
      name,
      description,
      isPartOf: { '@id': `${ORIGIN}/#website` },
      about: { '@id': service ? `${url}#service` : ORG_ID },
      breadcrumb: { '@id': `${url}#breadcrumb` },
      inLanguage: 'en-US',
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${url}#breadcrumb`,
      itemListElement: trail.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, item: c.item })),
    },
  ];
  if (service) {
    graph.push({
      '@type': 'Service',
      '@id': `${url}#service`,
      name: service.name,
      serviceType: service.serviceType,
      description: service.description ?? description,
      url,
      provider: { '@type': 'Organization', '@id': ORG_ID, name: 'Folio3 Azure', url: `${ORIGIN}/` },
      areaServed: 'Worldwide',
      ...(service.audience ? { audience: { '@type': 'BusinessAudience', name: service.audience } } : {}),
    });
  }
  graph.push(...extra);
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }) }}
    />
  );
}
