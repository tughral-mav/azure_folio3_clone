/** Utility/template pages that must not be indexed: they get <meta name="robots" content="noindex, follow">
 *  and are left out of the XML sitemap (SEO brief, section F). */
export const NOINDEX_PATHS = new Set<string>(['/case-study-slider-for-mobile/']);
