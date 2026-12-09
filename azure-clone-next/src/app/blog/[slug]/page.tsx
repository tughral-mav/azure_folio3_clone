import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getBlogSlugs, getBlogPost } from '@/lib/content';
import { OneToOneCTA } from '@/components/sections/OneToOneCTA';
import { FaqSchema } from '@/components/seo/FaqSchema';

// ISR — blog posts revalidate hourly (per BLUEPRINT.md §1.3)
export const revalidate = 3600;

export function generateStaticParams() {
  return getBlogSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) return {};
  const title = post.seoTitle ?? post.title;
  const description = post.seoDescription ?? post.description ?? undefined;
  return {
    title,
    description,
    alternates: { canonical: `/blog/${slug}/` },
    openGraph: { title, description, type: 'article', images: post.heroImage ? [post.heroImage] : [] },
  };
}

export default async function BlogPost({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) notFound();

  const url = `https://azure.folio3.com/blog/${slug}/`;
  const absImg = post.heroImage ? (post.heroImage.startsWith('http') ? post.heroImage : `https://azure.folio3.com${post.heroImage}`) : undefined;
  // Structured data — one connected graph per post (WebPage ⇄ BlogPosting ⇄ BreadcrumbList), linked by
  // @id to the site-wide Organization/WebSite in layout.tsx. The description mirrors the meta description.
  const ORG = 'https://azure.folio3.com/#organization';
  const firstPara = post.body[0] ? (post.body[0].length > 155 ? `${post.body[0].slice(0, 152).replace(/\s+\S*$/, '')}…` : post.body[0]) : undefined;
  const description = post.seoDescription ?? post.description ?? firstPara;
  const wordCount = post.bodyHtml ? post.bodyHtml.replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length : undefined;
  const orgRef = { '@type': 'Organization', '@id': ORG, name: 'Folio3 Azure', url: 'https://azure.folio3.com/' };
  const webPageLd = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': `${url}#webpage`,
    url,
    name: post.seoTitle ?? post.title,
    description,
    isPartOf: { '@id': 'https://azure.folio3.com/#website' },
    breadcrumb: { '@id': `${url}#breadcrumb` },
    ...(absImg ? { primaryImageOfPage: { '@type': 'ImageObject', url: absImg } } : {}),
    inLanguage: 'en-US',
  };
  const articleLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    '@id': `${url}#article`,
    url,
    headline: post.title.length > 110 ? `${post.title.slice(0, 107).trimEnd()}…` : post.title,
    description,
    ...(absImg ? { image: { '@type': 'ImageObject', url: absImg } } : {}),
    datePublished: post.datePublished,
    dateModified: post.dateModified,
    mainEntityOfPage: { '@id': `${url}#webpage` },
    isPartOf: { '@id': 'https://azure.folio3.com/blog/#blog' },
    author: orgRef,
    publisher: {
      ...orgRef,
      logo: { '@type': 'ImageObject', url: 'https://azure.folio3.com/wp-content/uploads/2022/06/folio3_by_azure.svg' },
    },
    ...(wordCount ? { wordCount } : {}),
    inLanguage: 'en-US',
  };
  const breadcrumbLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    '@id': `${url}#breadcrumb`,
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://azure.folio3.com/' },
      { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://azure.folio3.com/blog/' },
      { '@type': 'ListItem', position: 3, name: post.title, item: url },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />
      <FaqSchema items={post.faq} pageUrl={url} />
      <article className="container-x max-w-3xl py-16">
        <h1 className="text-3xl font-bold leading-tight lg:text-4xl">{post.title}</h1>
        {post.dateModified && (
          <p className="mt-4 text-sm text-body">
            <time dateTime={post.dateModified}>
              Last updated: {new Date(`${post.dateModified}T00:00:00Z`).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' })}
            </time>
          </p>
        )}
        {post.description && !post.hideDescription && <p className="mt-4 text-lg text-body">{post.description}</p>}
        {post.heroImage && (
          <Image src={post.heroImage} alt={post.title} width={768} height={432} className="mt-8 h-auto w-full rounded-xl" priority />
        )}

        {/* real article body (ordered HTML when extracted; flattened paragraphs otherwise) */}
        {post.bodyHtml ? (
          <div className="post-body mt-10" dangerouslySetInnerHTML={{ __html: post.bodyHtml }} />
        ) : (
          <div className="mt-10 space-y-5">
            {post.body.map((p, i) => <p key={i} className="text-base leading-relaxed text-body">{p}</p>)}
          </div>
        )}
      </article>

      {/* Related Blogs */}
      {post.related.length > 0 && (
        <section className="section bg-surface-tint">
          <div className="container-x">
            <h2 className="mb-10 text-center text-2xl lg:text-3xl">Related Blogs</h2>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
              {post.related.map((r) => (
                <Link key={r.href} href={r.href} className="flex flex-col overflow-hidden rounded-xl border border-surface-line bg-white shadow-card transition-shadow hover:shadow-cardHover">
                  {r.image && <Image src={r.image} alt={r.title} width={400} height={225} className="h-44 w-full object-cover" />}
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="text-lg leading-snug hover:text-brand">{r.title}</h3>
                    <span className="mt-3 inline-block text-sm font-semibold text-brand">Read article →</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <OneToOneCTA tone="light" />
    </>
  );
}
