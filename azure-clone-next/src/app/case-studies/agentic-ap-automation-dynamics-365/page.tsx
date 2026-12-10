import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { Reveal } from '@/components/ui/Reveal';
import { OneToOneCTA } from '@/components/sections/OneToOneCTA';
import { Icon } from './icons';
import content from '../../../../content-kit/case-studies/agentic-ap-automation-dynamics-365.json';

/**
 * Case study: Agentic Accounts Payable Automation for Microsoft Dynamics 365
 * (early adopter / design partner program — two white-label customers).
 * All copy lives in content-kit/case-studies/agentic-ap-automation-dynamics-365.json.
 * Section order + visual language mirror the other case-study pages in /case-studies/.
 */

const c = content;
const SLUG = c.slug;
const ORIGIN = 'https://azure.folio3.com';
const CRUMB = c.card.title;

export function generateMetadata(): Metadata {
  const og = localImg(c.meta.ogImage);
  return {
    // the meta title already carries the "| Folio3 Azure" brand — bypass the layout template
    title: { absolute: c.meta.title },
    description: c.meta.description,
    alternates: { canonical: `/${SLUG}/` },
    openGraph: { title: c.meta.title, description: c.meta.description, type: 'website', url: `/${SLUG}/`, ...(og ? { images: [og] } : {}) },
  };
}

/** Exact-path existence check: returns the path if the file is in /public, else ''. */
const localImg = (p: string) => (p && existsSync(path.join(process.cwd(), 'public', p)) ? p : '');

const splitHi = (t: string) => { const w = t.split(' '); if (w.length < 3) return { head: t, tail: '' }; const n = Math.ceil(w.length * 0.6); return { head: w.slice(0, n).join(' ') + ' ', tail: w.slice(n).join(' ') }; };

type InlineLink = { anchor: string; href: string };

/** Wraps the FIRST exact occurrence of each anchor in `text` with a link (wording untouched).
 *  Relative hrefs use next/link; absolute ones a plain <a>. */
function linkify(text: string, links: InlineLink[] | undefined, className: string): React.ReactNode {
  if (!links?.length) return text;
  const hits = links
    .map((l) => ({ ...l, at: text.indexOf(l.anchor) }))
    .filter((l) => l.at >= 0)
    .sort((a, b) => a.at - b.at);
  const out: React.ReactNode[] = [];
  let pos = 0;
  hits.forEach((h, i) => {
    if (h.at < pos) return;
    out.push(text.slice(pos, h.at));
    out.push(h.href.startsWith('/') || h.href.startsWith('#')
      ? <Link key={i} href={h.href} className={className}>{h.anchor}</Link>
      : <a key={i} href={h.href} className={className}>{h.anchor}</a>);
    pos = h.at + h.anchor.length;
  });
  out.push(text.slice(pos));
  return out;
}
const BODY_LINK = 'font-medium text-brand underline decoration-brand/40 underline-offset-2 hover:decoration-brand';
const LIGHT_LINK = 'text-white underline decoration-white/50 underline-offset-2 hover:decoration-white';

const Check = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="mt-1 h-4 w-4 shrink-0 text-brand" aria-hidden><path d="m5 12 4.5 4.5L19 7" /></svg>
);

export default function Page() {
  const { head, tail } = splitHi(c.hero.h1);
  const heroImg = localImg(c.hero.img);
  const impactImg = localImg(c.impact.img);
  const closingImg = localImg(c.closing.img);

  const pageUrl = `${ORIGIN}/${SLUG}/`;
  const ogAbs = localImg(c.meta.ogImage);
  const webPageLd = {
    '@context': 'https://schema.org', '@type': 'WebPage', '@id': `${pageUrl}#webpage`, url: pageUrl,
    name: c.meta.title, description: c.meta.description, isPartOf: { '@id': `${ORIGIN}/#website` },
    breadcrumb: { '@id': `${pageUrl}#breadcrumb` }, inLanguage: 'en-US',
    ...(ogAbs ? { primaryImageOfPage: { '@type': 'ImageObject', url: `${ORIGIN}${ogAbs}` } } : {}),
  };
  const breadcrumbLd = {
    '@context': 'https://schema.org', '@type': 'BreadcrumbList', '@id': `${pageUrl}#breadcrumb`,
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${ORIGIN}/` },
      { '@type': 'ListItem', position: 2, name: 'Case Studies', item: `${ORIGIN}/case-studies/` },
      { '@type': 'ListItem', position: 3, name: CRUMB, item: pageUrl },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />

      {/* ---------- Hero ---------- */}
      <section className="relative overflow-hidden bg-[linear-gradient(110deg,#eef3f8_0%,#dfeaf5_100%)]">
        <div className="container-x relative grid items-center gap-10 py-16 lg:grid-cols-2 lg:py-24">
          <div>
            <p className="mb-4 text-sm font-semibold uppercase tracking-wider text-brand">{c.hero.eyebrow}</p>
            <h1 className="text-4xl font-bold leading-[1.15] text-ink lg:text-5xl">{head}{tail && <span className="text-brand">{tail}</span>}</h1>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link href={c.hero.cta.href} className="btn bg-brand-navy uppercase tracking-wide text-white hover:bg-brand">{c.hero.cta.text}</Link>
            </div>
          </div>
          {heroImg && (
            <Reveal animation="zoomIn" className="relative">
              <Image src={heroImg} alt="Agentic accounts payable automation for Microsoft Dynamics 365" width={1200} height={800} sizes="(max-width: 1024px) 100vw, 50vw" className="h-auto w-full rounded-2xl shadow-card" priority />
            </Reveal>
          )}
        </div>
      </section>
      <div className="bg-brand"><div className="container-x py-3 text-sm text-white/90"><Link href="/" className="hover:underline">Home</Link><span className="px-2">»</span><Link href="/case-studies/" className="hover:underline">Case Studies</Link><span className="px-2">»</span><span>{CRUMB}</span></div></div>

      {/* ---------- Client info strip + About The Clients ---------- */}
      <section className="bg-[linear-gradient(120deg,#143CD5_0%,#1742E7_55%,#2F69F2_100%)] py-16 text-white lg:py-20">
        <div className="container-x grid items-center gap-10 lg:grid-cols-[0.8fr_1.6fr]">
          <div className="grid grid-cols-3 gap-5 lg:grid-cols-1 lg:gap-7 lg:border-r lg:border-white/25 lg:pr-10">
            {c.client.facts.map((f) => (
              <div key={f.icon} className="text-center lg:text-left">
                <Icon name={f.icon} className="text-white [&>svg]:h-9 [&>svg]:w-9" />
                <p className="mt-2 text-sm font-semibold leading-snug">{f.label}</p>
              </div>
            ))}
          </div>
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-white/70">{c.client.eyebrow}</p>
            <h2 className="mt-2 text-3xl font-bold lg:text-4xl">{c.client.name}</h2>
            {c.client.description.map((p, i) => <p key={i} className="mt-4 max-w-3xl leading-relaxed text-white/90">{p}</p>)}
            <div className="mt-8 grid gap-5 md:grid-cols-2">
              {c.client.profiles.map((p) => (
                <div key={p.title} className="rounded-2xl border border-white/20 bg-white/10 p-6">
                  <h3 className="text-lg font-semibold">{p.title}</h3>
                  <p className="mt-1 text-sm font-medium text-white/75">{linkify(p.platform, 'platformLinks' in p ? p.platformLinks : undefined, LIGHT_LINK)}</p>
                  <p className="mt-3 text-sm leading-relaxed text-white/90">{p.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Business Outcomes Being Validated ---------- */}
      <section className="section bg-white">
        <div className="container-x">
          <Reveal animation="fadeInUp"><h2 className="text-center text-3xl font-bold leading-tight text-ink lg:text-4xl">{c.outcomes.heading}</h2></Reveal>
          <div className="mt-12 grid gap-6 sm:grid-cols-3">
            {c.outcomes.stats.map((s, i) => (
              <Reveal key={s.value} animation="fadeInUp" delay={i * 70}>
                <div className="flex h-full flex-col items-center rounded-2xl border border-[#e9eefb] bg-[#f5f8fe] p-8 text-center card-hover">
                  <span className="text-3xl font-bold leading-tight text-brand lg:text-4xl">{s.value}</span>
                  <p className="mt-2 text-base leading-relaxed text-body">{s.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <div className="mx-auto mt-14 max-w-4xl rounded-2xl bg-[#eef3fb] p-8 lg:p-10">
            <h3 className="text-xl font-semibold text-ink">{c.outcomes.areasHeading}</h3>
            <ul className="mt-5 grid gap-x-8 gap-y-3 sm:grid-cols-2">
              {c.outcomes.areas.map((a) => <li key={a} className="flex gap-3 text-body"><Check /><span>{a}</span></li>)}
            </ul>
          </div>
        </div>
      </section>

      {/* ---------- The Customers ---------- */}
      <section className="section bg-surface-tint">
        <div className="container-x grid gap-10 lg:grid-cols-[0.9fr_1.3fr] lg:gap-16">
          <div>
            <Reveal animation="fadeInUp"><h2 className="text-3xl font-bold leading-tight text-ink lg:text-4xl">{c.customer.heading}</h2></Reveal>
            {c.customer.paragraphs.map((p, i) => <p key={i} className="mt-4 leading-relaxed text-body">{p}</p>)}
          </div>
          <ul className="space-y-4">
            {c.customer.bullets.map((b, i) => (
              <Reveal key={i} animation="fadeInUp" delay={i * 50}>
                <li className="flex gap-4 rounded-2xl border border-surface-line bg-white p-5 shadow-card">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand/10 text-sm font-bold text-brand">{i + 1}</span>
                  <span className="leading-relaxed text-body">{b}</span>
                </li>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* ---------- The Problem: What The Companies Needed ---------- */}
      <section className="section bg-white">
        <div className="container-x grid items-start gap-10 lg:grid-cols-[0.95fr_1.15fr] lg:gap-16">
          <div className="rounded-2xl bg-[#eef3fb] p-8 lg:p-10">
            <span className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-brand/10 text-brand">
              <Icon name="alert" className="[&>svg]:h-7 [&>svg]:w-7" />
            </span>
            <p className="mt-6 text-sm font-semibold uppercase tracking-wider text-brand">{c.needs.eyebrow}</p>
            <h2 className="mt-2 text-3xl font-bold leading-tight text-ink lg:text-4xl">{c.needs.heading}</h2>
            <p className="mt-4 text-body">{c.needs.intro}</p>
            <Link href={c.needs.cta.href} className="mt-7 inline-flex items-center gap-2 rounded-full bg-brand px-6 py-3 text-sm font-semibold uppercase tracking-wide text-white transition hover:opacity-90">{c.needs.cta.text} <span aria-hidden>→</span></Link>
          </div>
          <ol className="space-y-5">
            {c.needs.items.map((n, i) => (
              <Reveal key={n.text} animation="fadeInUp" delay={i * 60}>
                <li className="flex gap-5">
                  <div className="flex flex-col items-center self-stretch">
                    <span className="relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-brand/10 text-brand">
                      <Icon name={n.icon} className="[&>svg]:h-7 [&>svg]:w-7" />
                      <span className="absolute -right-1 -top-1 flex h-6 w-6 items-center justify-center rounded-full bg-brand text-xs font-bold text-white">{i + 1}</span>
                    </span>
                    {i < c.needs.items.length - 1 && <span className="mt-1 w-px flex-1 border-l-2 border-dashed border-brand/25" aria-hidden />}
                  </div>
                  <p className="pt-4 leading-relaxed text-body">{n.text}{'strong' in n && n.strong && <> <strong className="font-semibold text-ink">{n.strong}</strong></>}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* ---------- Folio3 Solution: shared core + ERP adapters ---------- */}
      <section className="section bg-surface-tint">
        <div className="container-x">
          <div className="mx-auto max-w-4xl text-center">
            <Reveal animation="fadeInUp"><h2 className="text-3xl font-bold leading-tight text-ink lg:text-4xl">{c.solution.heading}</h2></Reveal>
            <p className="mt-5 leading-relaxed text-body">{linkify(c.solution.intro, c.solution.introLinks, BODY_LINK)}</p>
          </div>
          {c.solution.groups.map((g, gi) => (
            <div key={g.heading} className={gi ? 'mt-14' : 'mt-12'}>
              <h3 className="text-center text-2xl font-bold text-ink">{linkify(g.heading, 'headingLinks' in g ? g.headingLinks : undefined, BODY_LINK)}</h3>
              <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {g.items.map((t, i) => (
                  <Reveal key={t.text} animation="fadeInUp" delay={(i % 3) * 60} className="h-full">
                    <div className="flex h-full flex-col items-center rounded-2xl border border-surface-line bg-white p-7 text-center shadow-card card-hover">
                      <span className="flex h-16 w-16 items-center justify-center rounded-full bg-brand/10 text-brand">
                        <Icon name={t.icon} className="[&>svg]:h-8 [&>svg]:w-8" />
                      </span>
                      <p className="mt-5 text-sm leading-relaxed text-body">{linkify(t.text, 'links' in t ? t.links : undefined, BODY_LINK)}</p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ---------- End-to-End Agentic AP Workflow ---------- */}
      <section className="section bg-white">
        <div className="container-x">
          <Reveal animation="fadeInUp"><h2 className="text-center text-3xl font-bold leading-tight text-ink lg:text-4xl">{c.workflow.heading}</h2></Reveal>
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {c.workflow.steps.map((s, i) => (
              <Reveal key={s.title} animation="fadeInUp" delay={(i % 3) * 70} className="h-full">
                <article className="flex h-full flex-col rounded-2xl border border-surface-line bg-white p-7 shadow-card">
                  <div className="flex items-center gap-4">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brand/10 text-brand">
                      <Icon name={s.icon} className="[&>svg]:h-6 [&>svg]:w-6" />
                    </span>
                    <p className="text-sm font-semibold uppercase tracking-wider text-brand">Step {String(i + 1).padStart(2, '0')}</p>
                  </div>
                  <h3 className="mt-4 text-xl font-bold leading-snug text-ink">{s.title}</h3>
                  <p className="mt-3 leading-relaxed text-body">{s.intro}</p>
                  {'bullets' in s && s.bullets && (
                    <ul className="mt-3 space-y-2">
                      {s.bullets.map((b) => <li key={b} className="flex gap-3 text-sm text-body"><Check /><span>{b}</span></li>)}
                    </ul>
                  )}
                  {'outro' in s && s.outro && <p className="mt-3 text-sm leading-relaxed text-body">{s.outro}</p>}
                  <div className="mt-auto pt-6">
                    <div className="rounded-xl border-l-4 border-brand bg-[#eef3fb] p-4">
                      <h4 className="text-xs font-semibold uppercase tracking-wider text-brand">Business Value</h4>
                      <p className="mt-1.5 text-sm leading-relaxed text-ink">{s.value}</p>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Why Two Early Adopters ---------- */}
      <section className="section bg-surface-tint">
        <div className="container-x">
          <div className="mx-auto max-w-3xl text-center">
            <Reveal animation="fadeInUp"><h2 className="text-3xl font-bold leading-tight text-ink lg:text-4xl">{c.why.heading}</h2></Reveal>
            <p className="mt-5 text-body">{c.why.intro}</p>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2">
            {c.why.items.map((w, i) => (
              <Reveal key={w.lead} animation="fadeInUp" delay={i * 60}>
                <div className="flex h-full gap-4 rounded-2xl border border-surface-line bg-white p-6 shadow-card">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand text-sm font-bold text-white">{i + 1}</span>
                  <p className="leading-relaxed text-body"><strong className="font-semibold text-ink">{w.lead}</strong> {w.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Impact & Outcomes ---------- */}
      <section className="section bg-white">
        <div className="container-x">
          <div className="mx-auto max-w-3xl text-center">
            <Reveal animation="fadeInUp"><h2 className="text-3xl font-bold leading-tight text-ink lg:text-4xl">{c.impact.heading}</h2></Reveal>
            <p className="mt-5 text-body">{c.impact.intro}</p>
          </div>
          <div className={`mt-12 grid items-center gap-10 ${impactImg ? 'lg:grid-cols-[1fr_1.3fr]' : ''}`}>
            {impactImg && <Reveal animation="zoomIn"><Image src={impactImg} alt="" width={520} height={446} className="h-auto w-full rounded-2xl" /></Reveal>}
            <ul className="grid gap-x-8 gap-y-4 sm:grid-cols-2">
              {c.impact.bullets.map((b) => <li key={b} className="flex gap-3 text-body"><Check /><span>{b}</span></li>)}
            </ul>
          </div>
          <div className="mx-auto mt-14 max-w-4xl rounded-2xl bg-[#eef3fb] p-8 text-center lg:p-10">
            <p className="leading-relaxed text-ink">{c.impact.principle}</p>
            <ol className="mt-6 flex flex-wrap items-center justify-center gap-2" aria-label="AP flow">
              {c.impact.flow.map((f, i) => (
                <li key={f} className="flex items-center gap-2">
                  <span className="rounded-full bg-brand px-4 py-1.5 text-sm font-semibold text-white">{f}</span>
                  {i < c.impact.flow.length - 1 && <span aria-hidden className="font-bold text-brand">→</span>}
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* ---------- Closing CTA ---------- */}
      <section className="relative overflow-hidden bg-[linear-gradient(120deg,#143CD5_0%,#1742E7_55%,#2F69F2_100%)] py-16 lg:py-20">
        <div className="pointer-events-none absolute inset-0 [background:radial-gradient(60%_120%_at_75%_30%,rgba(255,255,255,0.16)_0%,transparent_60%)]" />
        <div className="container-x relative grid items-center gap-10 lg:grid-cols-2">
          <div>
            <h2 className="max-w-2xl text-3xl font-bold leading-tight text-white lg:text-4xl">{linkify(c.closing.heading, c.closing.headingLinks, LIGHT_LINK)}</h2>
            <p className="mt-4 max-w-xl text-white/85">{c.closing.subtitle}</p>
            <Link href={c.closing.cta.href} className="btn mt-7 bg-brand-navy uppercase tracking-wide text-white hover:bg-white hover:text-brand-navy">{c.closing.cta.text}</Link>
          </div>
          {closingImg && <Reveal animation="zoomIn"><Image src={closingImg} alt="" width={520} height={380} className="mx-auto h-auto w-full max-w-[420px]" /></Reveal>}
        </div>
      </section>

      {/* ---------- Standard contact form block ---------- */}
      <OneToOneCTA tone="light" />

      {/* ---------- Related content ---------- */}
      <section className="section bg-white">
        <div className="container-x">
          <Reveal animation="fadeInUp"><h2 className="text-center text-3xl font-bold leading-tight text-ink lg:text-4xl">{c.related.heading}</h2></Reveal>
          <div className="mx-auto mt-12 grid max-w-5xl grid-cols-1 gap-6 md:grid-cols-2">
            {c.related.items.map((r) => {
              const img = localImg(r.img);
              return (
                <Link key={r.href} href={r.href} className="group flex flex-col rounded-2xl border border-surface-line bg-white p-5 shadow-card transition-shadow hover:shadow-cardHover">
                  {img && <Image src={img} alt="" width={696} height={476} sizes="(min-width: 768px) 40vw, 100vw" className="aspect-[16/9] h-auto w-full rounded-lg border border-surface-line object-cover" />}
                  <span className="mt-5 text-lg font-semibold text-ink group-hover:text-brand">{r.title}</span>
                  <span className="mt-1 text-sm font-semibold text-brand">Read More →</span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
