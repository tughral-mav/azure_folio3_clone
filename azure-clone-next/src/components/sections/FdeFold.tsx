import Link from 'next/link';
import { MonitorSmartphone, Rocket, UserCog, type LucideIcon } from 'lucide-react';
import { Reveal } from '@/components/ui/Reveal';

// Home page "New service" fold promoting Forward Deployed Engineering (Figma: burq – FDE fold).
const HIGHLIGHTS: { title: string; body: string; Icon: LucideIcon }[] = [
  { title: 'Embedded FDE and FDC team', body: 'An engineer and a consultant work inside your Azure tenant.', Icon: UserCog },
  { title: '8 to 12 week production pilot', body: 'One use case, live and measured against today’s baseline.', Icon: Rocket },
  { title: 'Run and tune after go-live', body: 'Monitoring, tuning and releases, then the next use case.', Icon: MonitorSmartphone },
];

const AGENTS = ['Service desk agent', 'Recruitment agent', 'Expense agent', 'IT asset agent', 'Fabric data agents'];

const ctaBase =
  'inline-flex w-full items-center justify-center rounded border border-brand-navy px-4 py-[18px] text-center text-sm uppercase leading-snug tracking-[2px] transition-colors duration-300 sm:w-auto lg:text-base';

export function FdeFold() {
  return (
    <section className="bg-white px-5 py-16 sm:px-6 lg:px-10 lg:py-20">
      <div
        className="relative mx-auto flex w-full max-w-[1380px] flex-col gap-10 overflow-hidden rounded px-6 py-12 sm:px-10 lg:gap-14 lg:p-20"
        style={{ backgroundImage: 'linear-gradient(180deg, #1742E7 0%, #0A2BA7 134.27%)' }}
      >
        <div className="relative flex flex-col gap-10 lg:flex-row lg:items-center lg:gap-16">
          <Reveal animation="fadeInLeft" className="flex flex-col gap-6 lg:w-[658px] lg:shrink-0">
            <p className="text-base font-bold uppercase leading-none tracking-[2px] text-white lg:text-xl">New service</p>
            <h2 className="font-sans text-3xl font-bold leading-tight text-white lg:text-[45px] lg:leading-[64px]">
              Forward deployed engineering: get your Azure AI pilot into production
            </h2>
            <p className="text-lg leading-relaxed text-white lg:text-2xl lg:leading-10">
              Folio3 engineers work inside your Azure tenant, build the agent with your team on your data, and stay
              until it runs in production.
            </p>
            <div className="flex flex-wrap gap-x-4 gap-y-3">
              <Link
                href="/forward-deployed-engineering/"
                className={`${ctaBase} bg-brand-navy font-medium text-white hover:bg-white hover:text-brand-navy sm:w-[482px] sm:max-w-full sm:px-6`}
              >
                See forward deployed engineering
              </Link>
              <Link
                href="/forward-deployed-engineering/ai-pilot-to-production-assessment/"
                className={`${ctaBase} bg-white font-bold text-brand-navy hover:bg-brand-navy hover:text-white`}
              >
                Book a pilot-to-production assessment
              </Link>
            </div>
          </Reveal>

          <Reveal animation="fadeInRight" className="flex min-w-0 flex-1 flex-col gap-4">
            {HIGHLIGHTS.map(({ title, body, Icon }) => (
              <div key={title} className="flex items-start gap-4 rounded border border-[#DCE3F2] bg-white px-5 py-5 sm:gap-5 sm:px-6 sm:py-[22px]">
                <span className="flex size-14 shrink-0 sm:size-[72px] items-center justify-center rounded-[5.4px] bg-[#E8F0FF] text-[#1154ED]">
                  <Icon className="size-7 sm:size-8" strokeWidth={1.75} aria-hidden="true" />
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
            {AGENTS.map((agent) => (
              <li key={agent} className="rounded bg-[#106BFF] px-4 py-3 text-[15px] font-medium leading-none text-white">
                {agent}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
