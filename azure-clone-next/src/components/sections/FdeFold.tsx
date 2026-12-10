import Link from 'next/link';
import { Reveal } from '@/components/ui/Reveal';

// Home page "New service" fold promoting Forward Deployed Engineering (Figma: burq – FDE fold).
// Icons: users-gear and rocket are Font Awesome Free 6 (CC BY 4.0); laptop-mobile is drawn to match the design.
const ICONS = '/wp-content/uploads/2026/12';
const HIGHLIGHTS = [
  { title: 'Embedded FDE and FDC team', body: 'An engineer and a consultant work inside your Azure tenant.', icon: `${ICONS}/fde-users-gear.svg` },
  { title: '8 to 12 week production pilot', body: 'One use case, live and measured against today’s baseline.', icon: `${ICONS}/fde-rocket.svg` },
  { title: 'Run and tune after go-live', body: 'Monitoring, tuning and releases, then the next use case.', icon: `${ICONS}/fde-laptop-mobile.svg` },
];

// Soft sweeping light/shadow bands that recreate the design's background texture without an image.
function FoldTexture() {
  return (
    <svg
      className="pointer-events-none absolute inset-0 size-full"
      viewBox="0 0 1380 848"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <defs>
        <filter id="fde-soft" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="10" />
        </filter>
        <filter id="fde-softer" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="28" />
        </filter>
        <filter id="fde-thin" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="3" />
        </filter>
        <linearGradient id="fde-sheen" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0.16" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
      </defs>
      <g fill="none" strokeLinecap="round">
        {/* light sweeping arcs (top and left) */}
        <path d="M-120 300C200 40 700-40 1500 60" stroke="#4D86FF" strokeOpacity="0.28" strokeWidth="60" filter="url(#fde-soft)" />
        <path d="M-80 150C320-20 820-30 1500 0" stroke="#7FA8FF" strokeOpacity="0.22" strokeWidth="14" filter="url(#fde-thin)" />
        <path d="M40 900C70 560 260 300 640 150" stroke="#2E6BFF" strokeOpacity="0.32" strokeWidth="110" filter="url(#fde-softer)" />
        <path d="M150 900C170 640 330 420 620 300" stroke="#8FB3FF" strokeOpacity="0.16" strokeWidth="12" filter="url(#fde-thin)" />
        <path d="M470 900C490 720 540 600 650 520" stroke="#3F78FF" strokeOpacity="0.3" strokeWidth="34" filter="url(#fde-soft)" />
        {/* deep folds (bottom and right) */}
        <path d="M820 900C900 700 1080 580 1500 500" stroke="#00008F" strokeOpacity="0.45" strokeWidth="150" filter="url(#fde-softer)" />
        <path d="M1000 900C1070 740 1220 640 1500 600" stroke="#5C8DFF" strokeOpacity="0.3" strokeWidth="36" filter="url(#fde-soft)" />
        <path d="M1160 220C1300 360 1360 560 1320 900" stroke="#3A74FF" strokeOpacity="0.26" strokeWidth="70" filter="url(#fde-softer)" />
        <path d="M1260 120C1400 300 1440 520 1420 900" stroke="#9DBBFF" strokeOpacity="0.14" strokeWidth="10" filter="url(#fde-thin)" />
      </g>
      <ellipse cx="1300" cy="780" rx="240" ry="160" fill="url(#fde-sheen)" filter="url(#fde-softer)" />
    </svg>
  );
}

const AGENTS = [
  { label: 'Service desk agent', href: '/ai-agents/ai-powered-ticketing-and-customer-service-agent/' },
  { label: 'Recruitment agent', href: '/ai-powered-solutions/copilot-for-recruitment/' },
  { label: 'Expense agent', href: '/ai-agents/smartexpense-agent/' },
  { label: 'IT asset agent', href: '/ai-agents/it-asset-management-agent/' },
  { label: 'Fabric data agents', href: '/ai-agents/fabric-data-agents/' },
];

const ctaBase =
  'inline-flex w-full items-center justify-center rounded border border-brand-navy px-4 py-[18px] text-center text-sm uppercase leading-snug tracking-[2px] transition-colors duration-300 lg:text-base';

export function FdeFold() {
  return (
    <section className="bg-white px-5 py-16 sm:px-6 lg:px-10 lg:py-20">
      <div
        className="relative mx-auto flex w-full max-w-[1380px] flex-col gap-10 overflow-hidden rounded px-6 py-12 sm:px-10 lg:gap-14 lg:p-20"
        style={{ backgroundImage: 'linear-gradient(180deg, #0237E6 0%, #0018D2 45%, #0000C2 75%, #0006B6 100%)' }}
      >
        <FoldTexture />
        <div className="relative flex flex-col gap-10 lg:flex-row lg:items-center lg:gap-16">
          <Reveal animation="fadeInLeft" className="flex flex-col gap-6 lg:w-[658px] lg:shrink-0">
            <p className="text-base font-bold uppercase leading-none tracking-[2px] text-white lg:text-xl">New service</p>
            <h2 className="font-sans text-3xl [text-wrap:wrap] font-bold leading-tight text-white lg:text-[45px] lg:leading-[64px]">
              Forward deployed engineering: get your Azure AI pilot into production
            </h2>
            <p className="text-lg leading-relaxed text-white lg:text-2xl lg:leading-10">
              Folio3 engineers work inside your Azure tenant, build the agent with your team on your data, and stay
              until it runs in production.
            </p>
            <div className="flex flex-wrap gap-x-4 gap-y-3">
              <Link
                href="/forward-deployed-engineering/"
                className={`${ctaBase} bg-white font-bold text-brand-navy hover:bg-brand-navy hover:text-white sm:w-[482px] sm:max-w-full sm:px-6`}
              >
                See forward deployed engineering
              </Link>
              <Link
                href="/forward-deployed-engineering/ai-pilot-to-production-assessment/"
                className={`${ctaBase} bg-white font-bold text-brand-navy hover:bg-brand-navy hover:text-white sm:w-auto`}
              >
                Book a pilot-to-production assessment
              </Link>
            </div>
          </Reveal>

          <Reveal animation="fadeInRight" className="flex min-w-0 flex-1 flex-col gap-4">
            {HIGHLIGHTS.map(({ title, body, icon }) => (
              <div key={title} className="flex items-start gap-4 rounded border border-[#DCE3F2] bg-white px-5 py-5 sm:gap-5 sm:px-6 sm:py-[22px]">
                <span className="flex size-14 shrink-0 items-center justify-center rounded-[5.4px] bg-[#E8F0FF] sm:size-[72px]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={icon} alt="" width={40} height={32} className="h-6 w-auto sm:h-8" />
                </span>
                <div className="flex min-w-0 flex-1 flex-col gap-1.5">
                  <h3 className="font-sans text-xl font-bold leading-[26px] text-[#1D262D]">{title}</h3>
                  <p className="text-base leading-[22px] text-[#171717]">{body}</p>
                </div>
              </div>
            ))}
          </Reveal>
        </div>

        <div className="relative flex flex-col gap-5 border-t border-[#1D262D]/15 pt-10">
          <p className="text-base font-bold uppercase leading-none tracking-[2px] text-white">Agents we take to production</p>
          <ul className="flex flex-wrap gap-3">
            {AGENTS.map(({ label, href }) => (
              <li key={label}>
                <Link
                  href={href}
                  className="block rounded bg-[#106BFF] px-4 py-3 text-[15px] font-medium leading-none text-white transition-colors duration-300 hover:bg-white hover:text-brand-navy"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
