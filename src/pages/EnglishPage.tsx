import React, { useState } from 'react';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { EnglishInquiry } from '../components/EnglishInquiry';
import { ProjectIllustration } from '../components/ProjectIllustration';
import { CLIENT_LOGO_SIZE_CLASS, EDITORIAL_STATS, FEATURED_CLIENTS, INTERNATIONAL_PROJECTS } from '../data/homeHighlights';
import {
  BOARD_PROFILES, EXPERT_NEEDS, HERO_IMAGE, PAN_CALLIGRAPHY_IMAGE, PAN_PORTRAIT_IMAGE, REGIONAL_LEADERS,
} from '../data/lixinData';
import { EN_PRACTICES } from '../lib/englishConstants';

const people = [...BOARD_PROFILES, ...REGIONAL_LEADERS];
const container = 'mx-auto max-w-[1280px] px-4';
const band = 'scroll-mt-14 py-8 sm:py-12 lg:py-14';
const heading = 'lixin-heading font-display text-2xl font-medium leading-tight text-marine lg:text-[30px]';
const link = 'inline-flex min-h-11 items-center gap-2 text-sm font-medium text-accent hover:underline cursor-pointer';
const review = [
  ['Project manager', 'First review'],
  ['Chief appraiser', 'Second review'],
  ['Legal representative', 'Final review'],
];

function goTo(id: string) {
  const target = document.getElementById(id);
  target?.focus({ preventScroll: true });
  target?.scrollIntoView({ block: 'start' });
}

export function EnglishPage() {
  const [request, setRequest] = useState({ topic: '' });

  function inquire(topic: string) {
    setRequest({ topic });
    goTo('en-contact');
  }

  return (
    <div lang="en" className="bg-white text-marine [overflow-wrap:anywhere]">
      <section className="relative bg-gradient-to-br from-white via-[#F6FAFF] to-[#EAF2FC] text-marine border-b border-[#144098]/[0.08] overflow-hidden">
        <div className={container + ' hero-reveal pt-20 pb-8 sm:pt-24 sm:pb-10 lg:pt-28 lg:pb-12'}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
            <div className="lg:col-span-5">
              <p className="flex items-center gap-2.5 text-xs font-medium tracking-wide text-accent sm:text-sm">
                <span className="lixin-rule" aria-hidden="true" />Shanghai Lixin Appraisal Co., Ltd.
              </p>
              <h1 className="mt-4 text-[clamp(1.75rem,7.2vw,3.15rem)] font-medium leading-[1.12] tracking-tight text-marine">
                Independent Valuation.<br />Trusted Judgment.
              </h1>
              <p className="mt-4 max-w-[44ch] text-[15px] leading-6 text-slate-600 sm:text-base">
                Based in Shanghai since 1996, we value businesses, technology and natural resources for transactions and financial reporting in China and overseas.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <button type="button" className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-lg bg-[#144098] px-5 text-sm font-medium text-white hover:bg-[#0E3074] transition-colors" onClick={() => goTo('en-practices')}>
                  Our services <ArrowRight size={16} />
                </button>
                <button type="button" className="min-h-11 cursor-pointer rounded-lg bg-white border border-[#144098]/25 px-5 text-sm font-medium text-marine hover:border-[#144098] hover:text-[#144098] transition-colors" onClick={() => goTo('en-team')}>Meet the team</button>
              </div>
            </div>
            <div className="lg:col-span-7">
              <div className="relative w-full aspect-[16/9] rounded-xl overflow-hidden bg-[#DCE8F8] border border-[#144098]/12 shadow-[0_18px_40px_-20px_rgba(20,64,152,0.24)]">
                <img
                  src={HERO_IMAGE}
                  alt="Clear sunlit panorama of Shanghai Lujiazui skyline across the Huangpu River"
                  referrerPolicy="no-referrer"
                  className="size-full object-cover object-center"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="en-overview" aria-label="Firm overview" className="scroll-mt-14 border-b border-slate-200">
        <dl className={container + ' grid grid-cols-2 gap-y-6 py-7 lg:grid-cols-4 lg:py-10'}>
          {EDITORIAL_STATS.map(({ en }) => (
            <div key={en.label} className="flex flex-col px-3 first:pl-0 even:border-l even:border-slate-200 odd:pl-0 last:pr-0 lg:border-l lg:border-slate-200 lg:px-6 lg:[&:not(:first-child)]:pl-6 lg:first:border-0">
              <dt className="mt-2 text-[13px] font-medium text-accent">{en.label}</dt>
              <dd className="order-first font-display text-[clamp(1.125rem,5.6vw,2rem)] tracking-tight leading-tight tabular-nums">{en.figure}</dd>
              <dd className="mt-1 text-xs leading-5 text-slate-600">{en.detail}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section id="en-clients" className={band}>
        <div className={container}>
          <h2 className={heading}>Selected clients</h2>
          <ul className="mt-6 grid grid-cols-3 gap-px bg-slate-200 sm:grid-cols-4 lg:grid-cols-6">
            {FEATURED_CLIENTS.map(([logo, , name]) => (
              <li key={logo} className="flex h-16 items-center justify-center bg-white px-4 sm:h-24">
                <img src={`/src/assets/images/clients/${logo}.webp`} alt={name} loading="lazy"
                  className={`w-full ${CLIENT_LOGO_SIZE_CLASS[logo] ?? 'max-w-28 h-10 sm:h-14'} object-contain saturate-50 transition-[filter] hover:saturate-100`} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="en-credentials" className={band + ' bg-[#EEF3FA]'}>
        <div className={container}>
          <h2 className={heading}>International engagements</h2>
          <div className="mt-6 grid items-start gap-4 md:grid-cols-3">
            {INTERNATIONAL_PROJECTS.map(({ subject, en }) => (
              <details key={subject} className="group overflow-hidden rounded-lg bg-white">
                <summary className="flex cursor-pointer list-none items-stretch focus-visible:outline-offset-[-3px] md:block [&::-webkit-details-marker]:hidden">
                  <div className="relative flex w-1/4 shrink-0 items-center overflow-hidden bg-[linear-gradient(135deg,#144098_0%,#1F66C9_58%,#3B89E6_100%)] max-md:[&>svg]:h-auto max-md:[&>svg]:w-[120%] max-md:[&>svg]:max-w-none md:h-28 md:w-full">
                    <ProjectIllustration subject={subject} />
                  </div>
                  <div className="p-4 lg:p-5">
                    <p className="text-xs font-medium text-accent">{en.category}</p>
                    <h3 className="mt-2 font-display text-lg leading-snug group-hover:text-accent lg:text-xl">{en.title}</h3>
                    <span className="mt-3 flex items-center gap-1 text-sm text-accent">
                      <span className="group-open:hidden">View project</span>
                      <span className="hidden group-open:inline">Hide details</span>
                      <ChevronDown size={16} className="group-open:rotate-180" />
                    </span>
                  </div>
                </summary>
                <div className="mx-4 border-t border-slate-200 py-3 lg:mx-5">
                  <p className="text-sm leading-6 text-slate-700">{en.detail}</p>
                  <button type="button" className={link} onClick={() => inquire('Similar project: ' + en.title)}>Discuss a similar project <ArrowRight size={15} /></button>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section id="en-practices" tabIndex={-1} className={band}>
        <div className={container}>
          <h2 className={heading}>Valuation and advisory services</h2>
          <div className="mt-6 grid gap-x-8 sm:grid-cols-2 lg:grid-cols-3">
            {EN_PRACTICES.map(({ id, title, summary }) => (
              <article key={id} id={'en-' + id} className="flex scroll-mt-20 flex-col border-t border-accent/25 py-4">
                <h3 className="font-display text-xl leading-tight">{title}</h3>
                <p className="my-2 text-sm leading-6 text-slate-600">{summary}</p>
                <button type="button" aria-label={'Ask about ' + title} className={link + ' mt-auto self-start'} onClick={() => inquire(title)}>Ask about this service <ArrowRight size={15} /></button>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="en-quality" className={band + ' bg-[#EEF4FC] border-y border-[#144098]/12 text-marine'}>
        <div className={container + ' grid gap-7 lg:grid-cols-[2fr_3fr] lg:gap-14'}>
          <div>
            <p className="flex items-center gap-3 text-xs font-medium uppercase tracking-widest text-accent"><span className="lixin-rule" aria-hidden="true" />Quality assurance</p>
            <h2 className="mt-4 text-2xl font-medium lg:text-3xl text-marine">Three reviews for every valuation report</h2>
            <p className="mt-4 text-sm leading-6 text-slate-600">In 1998, Lixin established an ISO 9001 quality management system and obtained certification from the Hong Kong Quality Assurance Agency.</p>
          </div>
          <div>
            <ol className="grid gap-4 sm:grid-cols-3">
              {review.map(([role, step], index) => (
                <li key={role} className="flex items-center gap-4 sm:block">
                  <span aria-hidden="true" className="font-display text-3xl text-accent tabular-nums">0{index + 1}</span>
                  <div><p className="text-xs font-medium text-accent sm:mt-2">{step}</p><p className="mt-1 font-display text-lg font-medium text-marine">{role}</p></div>
                </li>
              ))}
            </ol>
            <p className="mt-5 border-t border-[#144098]/15 pt-4 text-sm leading-6 text-slate-600">The quality management and chief appraiser’s offices score each report. Lixin sets separate assessment criteria for valuation reports and working papers.</p>
          </div>
        </div>
      </section>

      <section id="en-team" tabIndex={-1} className={band}>
        <div className={container}>
          <h2 className={heading}>Meet our professionals</h2>
          <div className="mt-6 grid gap-x-8 gap-y-3 md:grid-cols-2 xl:grid-cols-3">
            {EXPERT_NEEDS.map(({ name, en }) => {
              const person = people.find(member => member.name === name);
              if (!person) return null;
              return (
                <article key={name} className="flex gap-4 border-t border-accent/25 pt-4">
                  <img src={person.photo} alt={en.name} loading="lazy" className="h-24 w-[72px] shrink-0 rounded-md object-cover object-[center_18%] sm:h-32 sm:w-24" />
                  <div className="flex flex-col">
                    <h3 className="font-display text-xl">{en.name}</h3>
                    <p className="mt-1 text-[13px] font-medium text-accent">{en.title}</p>
                    <p className="my-2 text-[13px] leading-5 text-slate-600">{en.experience}</p>
                    <button type="button" aria-label={'Contact the team about ' + en.title} className={link + ' mt-auto self-start'} onClick={() => inquire(en.title)}>Contact the team <ArrowRight size={15} /></button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section id="en-heritage" className={band + ' bg-slate-50'}>
        <div className={container + ' grid items-center gap-8 lg:grid-cols-[2fr_3fr] lg:gap-14'}>
          <figure>
            <div className="mx-auto grid max-w-sm grid-cols-[2fr_3fr] items-center gap-6">
              <img src={PAN_PORTRAIT_IMAGE} width={212} height={278} alt="Dr Pan Xulun" loading="lazy" className="w-full bg-white p-1 shadow-sm grayscale" />
              <img src={PAN_CALLIGRAPHY_IMAGE} width={351} height={452} alt="Dr Pan’s handwritten dedication to integrity" loading="lazy" className="max-h-56 w-full object-contain mix-blend-multiply" />
            </div>
            <figcaption className="mt-3 text-center text-xs text-slate-600">Dr Pan Xulun (1893–1985) and his calligraphy</figcaption>
          </figure>
          <div>
            <h2 className={heading}>Our heritage</h2>
            <p className="mt-4 font-display text-xl leading-relaxed text-accent">For Dr Pan, integrity guided personal ambitions, daily conduct, professional work and relationships with others.</p>
            <ol className="mt-5 grid gap-4 border-y border-slate-300 py-5 sm:grid-cols-3">
              {[
                ['1927', 'The Lixin name dates back to Dr Pan’s work in Shanghai.'],
                ['1996', 'Shanghai Lixin Appraisal was established.'],
                ['2026', 'The firm marks 30 years of valuation practice.'],
              ].map(([year, text]) => (
                <li key={year} className="flex items-baseline gap-4 text-sm sm:block">
                  <span className="mb-1 block font-display text-2xl text-accent">{year}</span>{text}
                </li>
              ))}
            </ol>
            <p className="mt-5 text-sm leading-6 text-slate-700">We verify ownership, operations and financial information, then weigh market evidence, expected earnings and risk to estimate value as of the valuation date.</p>
          </div>
        </div>
      </section>

      <EnglishInquiry request={request} />
    </div>
  );
}
