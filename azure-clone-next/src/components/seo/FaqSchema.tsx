import { stripInlineLinks } from '@/components/ui/InlineLinks';

export type FaqPair = { q: string; a: string };

/**
 * Google's FAQ rich-result rules: one FAQPage per page, and only genuine question/answer pairs
 * that are visible on the page. Accordions are also used for benefit/challenge lists ("Scalability"),
 * so only entries phrased as a question are kept, and repeated questions are merged.
 */
export function faqEntities(items: FaqPair[]) {
  const seen = new Set<string>();
  return items
    .filter((it) => it.q && it.a && /\?\s*$/.test(it.q.trim()))
    .filter((it) => {
      const k = it.q.trim().toLowerCase();
      if (seen.has(k)) return false;
      seen.add(k);
      return true;
    })
    .map((it) => ({
      '@type': 'Question',
      name: it.q.trim(),
      acceptedAnswer: { '@type': 'Answer', text: stripInlineLinks(it.a).trim() },
    }));
}

export function FaqSchema({ items, pageUrl }: { items: FaqPair[]; pageUrl?: string }) {
  const mainEntity = faqEntities(items);
  if (!mainEntity.length) return null;
  const ld = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    ...(pageUrl ? { '@id': `${pageUrl}#faq`, url: pageUrl } : {}),
    mainEntity,
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />;
}
