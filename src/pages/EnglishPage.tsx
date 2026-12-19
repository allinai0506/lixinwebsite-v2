import React from 'react';
import { ArrowRight, Mail, MapPin, Phone } from 'lucide-react';
import { HERO_IMAGE, HQ_EMAIL_ADDRESS, HQ_PHONE_DISPLAY } from '../lib/englishConstants';
import { navigate } from '../lib/router';

const EN_METRICS = [
  {
    figure: '1996',
    label: 'Founded in Shanghai',
    detail: 'Inheriting Dr. Pan Xulun\'s 1927 "Lixin" brand; 30th anniversary in 2026',
  },
  {
    figure: '39 Countries',
    label: 'Global Reach',
    detail: 'Coverage across 34 provinces in China and 6 continents worldwide',
  },
  {
    figure: 'IVSC',
    label: 'Member Organization',
    detail: 'Joined the International Valuation Standards Council in 2025',
  },
  {
    figure: 'No. 1',
    label: '2021–2023 Quality Ranking',
    detail: 'Top-ranked for 3 consecutive years in Shanghai SASAC appraisal quality review',
  },
];

const EN_PRACTICES = [
  {
    index: '01',
    title: 'Enterprise Valuation & Financial Reporting',
    summary:
      'Statutory and advisory valuations for IPOs, M&A, restructuring, PPA (purchase price allocation), goodwill impairment testing, financial instruments, and share-based payments under CAS / IFRS.',
  },
  {
    index: '02',
    title: 'Cross-Border Transactions & IVS Advisory',
    summary:
      'Bilingual valuation and due diligence reports bridging International Valuation Standards (IVS) and PRC regulatory requirements for outbound investments and multinational acquisitions.',
  },
  {
    index: '03',
    title: 'Real Estate, Land & Urban Renewal',
    summary:
      'Delivered with affiliated Grade-A licensed property and land appraisers covering commercial complexes, REITs underlying assets, urban redevelopment, and collateral valuation.',
  },
  {
    index: '04',
    title: 'Mining Rights & Natural Resources',
    summary:
      'One of Shanghai\'s few firms holding both asset appraisal and mining rights qualifications, serving oil, gas, metals, overseas acquisitions, and expert-witness disputes.',
  },
  {
    index: '05',
    title: 'Data Assets, IP & Due Diligence',
    summary:
      'Member of the Shanghai Data Exchange offering data resource capitalization valuation, patent and know-how licensing/contribution appraisal, and pre-deal commercial due diligence.',
  },
  {
    index: '06',
    title: 'Fiscal Performance & Credit Assessment',
    summary:
      'Appointed appraisal firm to the Ministry of Finance Budget Evaluation Center, alongside corporate contract credit evaluation and entity credit ratings through Shanghai Lixin Tianyou.',
  },
];

const EN_LANDMARKS = [
  {
    year: '2019',
    title: 'Will Semiconductor Acquisition of OmniVision Technologies',
    detail:
      'Multi-jurisdiction semiconductor asset valuation spanning the US, Singapore, mainland China, and Taiwan, approved by the CSRC M&A Review Committee.',
  },
  {
    year: '2016',
    title: 'Palabora Copper Mine Acquisition (South Africa)',
    detail:
      'Mining rights valuation for one of South Africa\'s largest copper operations, unconditionally cleared by the CSRC and named "Best Overseas M&A Deal" by New Fortune.',
  },
  {
    year: 'Port Infrastructure',
    title: 'SIPG · Port of Zeebrugge Valuation (Belgium)',
    detail:
      'On-site infrastructure appraisal commissioned by Shanghai International Port Group, recognized by local port authorities and international stakeholders.',
  },
];

const EN_NETWORK = [
  'Shanghai (Headquarters)',
  'Beijing Branch (Mining & Fiscal)',
  'SOE Division (Beijing)',
  'Shenzhen Branch (Greater Bay Area)',
  'Jiangsu Branch & Nanjing Office',
  'Hubei Branch (Wuhan)',
  'Ningbo Lixin Appraisal',
  '3 Specialized Subsidiaries',
];

export const EnglishPage: React.FC = () => {
  return (
    <div lang="en" className="flex flex-col">
      {/* Hero Banner */}
      <section className="relative w-full min-h-[54dvh] lg:min-h-[62dvh] flex items-center bg-[#071A33] overflow-hidden">
        <img
          src={HERO_IMAGE}
          alt="Shanghai Pudong Lujiazui financial district skyline"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#071A33]/94 via-[#071A33]/82 to-[#071A33]/64"
        />
        <div className="relative z-10 w-full max-w-[1280px] mx-auto px-4 pt-24 pb-12 lg:pt-28 lg:pb-16">
          <div className="max-w-3xl space-y-4">
            <div className="flex items-center gap-2">
              <span className="w-5 h-[2px] bg-sky-400 shrink-0" aria-hidden="true" />
              <span className="text-xs font-medium tracking-wider uppercase text-sky-300">
                Shanghai Lixin Appraisal Co., Ltd. · 1996–2026
              </span>
            </div>
            <h1 className="font-display text-[clamp(2rem,4.2vw,3.25rem)] leading-[1.12] font-medium tracking-tight text-white [text-wrap:balance]">
              Independent Valuation Anchored in Fact &amp; Foresight
            </h1>
            <p className="text-[15px] leading-relaxed text-slate-200 max-w-[60ch]">
              Founded in 1996 and carrying forward Dr. Pan Xulun's 1927 "Lixin" legacy, we are one
              of China's first securities-qualified appraisal firms and a member of the International
              Valuation Standards Council (IVSC).
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${HQ_EMAIL_ADDRESS}?subject=${encodeURIComponent(
                  'International Valuation Inquiry — Shanghai Lixin Appraisal',
                )}`}
                className="inline-flex items-center gap-1.5 h-10 px-5 rounded-lg text-[13px] font-medium text-[#071A33] bg-white hover:bg-neutral-100 whitespace-nowrap transition-colors"
              >
                Email International Desk
                <Mail className="w-3.5 h-3.5" />
              </a>
              <button
                type="button"
                onClick={() => navigate('home')}
                className="inline-flex items-center gap-1.5 h-10 px-4 rounded-lg text-[13px] font-medium text-white bg-white/[0.1] border border-white/[0.2] hover:bg-white/[0.18] whitespace-nowrap cursor-pointer transition-colors"
              >
                Chinese Site (中文)
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Metrics Strip */}
      <section className="w-full bg-white border-b border-black/[0.08]">
        <div className="max-w-[1280px] mx-auto px-4 py-10 grid grid-cols-2 lg:grid-cols-4">
          {EN_METRICS.map((m, idx) => (
            <div
              key={m.label}
              className={`space-y-1 border-black/[0.08] ${
                idx % 2 === 1 ? 'border-l pl-4' : 'pr-4'
              } ${
                idx >= 2 ? 'border-t pt-4 mt-4 lg:mt-0 lg:border-t-0 lg:pt-0' : ''
              } ${
                idx === 0
                  ? 'lg:border-l-0 lg:pl-0 lg:pr-6'
                  : idx === EN_METRICS.length - 1
                  ? 'lg:border-l lg:pl-6 lg:pr-0'
                  : 'lg:border-l lg:px-6'
              }`}
            >
              <div className="font-display text-3xl lg:text-[34px] font-medium text-[#071A33] tabular leading-none">
                {m.figure}
              </div>
              <div className="text-[13px] font-medium text-[#1447A6] pt-1">{m.label}</div>
              <p className="text-xs leading-snug text-neutral-600">{m.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Overview & Credentials */}
      <section
        id="en-overview"
        className="w-full bg-[#F5F6F8] py-12 lg:py-16 border-b border-black/[0.08] scroll-mt-14"
      >
        <div className="max-w-[1280px] mx-auto px-4 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center gap-2">
              <span className="w-5 h-[2px] bg-[#1447A6] shrink-0" aria-hidden="true" />
              <span className="text-xs font-medium uppercase tracking-wide text-[#1447A6]">
                Firm Profile
              </span>
            </div>
            <h2 className="font-display text-2xl lg:text-[28px] font-medium tracking-tight text-[#071A33]">
              A Trusted Chinese Valuation Institution with Global Reach
            </h2>
            <div className="space-y-3.5 text-[14px] leading-[1.8] text-neutral-700">
              <p>
                Established in Shanghai in July 1996, Shanghai Lixin Appraisal Co., Ltd. ("LXA")
                holds China's securities and futures-related appraisal license, mineral exploration
                and mining rights appraisal qualification, and ISO 9001 quality management
                certification (audited by HKQAA since 1998/1999).
              </p>
              <p>
                Guided by Dr. Pan Xulun's founding ethos — integrity in ambition, conduct, work, and
                relationships — Lixin supports state-owned enterprises, listed companies,
                multinational corporations, financial institutions, and judicial bodies under a
                strict three-tier internal quality review system.
              </p>
              <p>
                In 2025, Lixin became a member of the International Valuation Standards Council
                (IVSC) and was awarded the title of "National Civilized Unit." In 2026, the firm
                joined the inaugural cohort of the Shanghai Outbound Professional Services Alliance.
              </p>
            </div>
          </div>

          <div className="lg:col-span-5 bg-white border border-black/[0.08] rounded-lg p-6 lg:p-7 space-y-4">
            <h3 className="font-display text-lg font-medium text-[#071A33] pb-3 border-b border-black/[0.08]">
              National Operating Network
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-[13px] text-neutral-700">
              {EN_NETWORK.map((item) => (
                <div key={item} className="flex items-center gap-2 py-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#1447A6] shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
            <div className="pt-3 border-t border-black/[0.06] text-xs text-neutral-500 leading-relaxed">
              Full Chinese directory, leadership biographies, and branch contacts are available on
              the main Chinese portal.
            </div>
          </div>
        </div>
      </section>

      {/* Core Practices */}
      <section
        id="en-practices"
        className="w-full bg-white py-12 lg:py-16 border-b border-black/[0.08] scroll-mt-14"
      >
        <div className="max-w-[1280px] mx-auto px-4 space-y-8">
          <div className="space-y-1.5 pb-4 border-b border-black/[0.08]">
            <div className="flex items-center gap-2">
              <span className="w-5 h-[2px] bg-[#1447A6] shrink-0" aria-hidden="true" />
              <span className="text-xs font-medium uppercase tracking-wide text-[#1447A6]">
                Practice Areas
              </span>
            </div>
            <h2 className="font-display text-2xl lg:text-[28px] font-medium tracking-tight text-[#071A33]">
              Integrated Valuation &amp; Advisory Capabilities
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-black/[0.08] rounded-lg overflow-hidden">
            {EN_PRACTICES.map((p) => (
              <div
                key={p.index}
                className="border-r border-b border-black/[0.08] p-6 lg:p-7 space-y-2.5 bg-white hover:bg-[#F8FAFC] transition-colors"
              >
                <div className="text-xs font-medium text-[#1447A6] tabular">{p.index}</div>
                <h3 className="font-display text-[17px] font-medium leading-snug text-[#071A33]">
                  {p.title}
                </h3>
                <p className="text-[13px] leading-relaxed text-neutral-600">{p.summary}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Cross-Border Landmark Engagements */}
      <section
        id="en-credentials"
        className="w-full bg-[#EEF3FA] border-y border-[#1447A6]/[0.12] py-12 lg:py-16 scroll-mt-14"
      >
        <div className="max-w-[1280px] mx-auto px-4 space-y-8">
          <div className="space-y-1.5 pb-4 border-b border-[#1447A6]/[0.14]">
            <div className="flex items-center gap-2">
              <span className="w-5 h-[2px] bg-[#1447A6] shrink-0" aria-hidden="true" />
              <span className="text-xs font-medium uppercase tracking-wide text-[#1447A6]">
                Selected Cross-Border Credentials
              </span>
            </div>
            <h2 className="font-display text-2xl lg:text-[28px] font-medium tracking-tight text-[#071A33]">
              Representative International Mandates
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 border border-black/[0.08] rounded-lg overflow-hidden divide-y md:divide-y-0 md:divide-x divide-black/[0.08] bg-white">
            {EN_LANDMARKS.map((item) => (
              <div key={item.title} className="p-6 lg:p-7 space-y-2.5">
                <div className="font-display text-xl font-medium text-[#1447A6] tabular">
                  {item.year}
                </div>
                <h3 className="font-display text-[17px] font-medium leading-snug text-[#071A33]">
                  {item.title}
                </h3>
                <p className="text-[13px] leading-relaxed text-neutral-600">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Headquarters Contact */}
      <section id="en-contact" className="w-full bg-[#F5F6F8] py-12 lg:py-16 scroll-mt-14">
        <div className="max-w-[1280px] mx-auto px-4">
          <div className="bg-white border border-black/[0.08] rounded-lg p-6 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-3">
              <div className="text-xs font-medium uppercase tracking-wide text-[#1447A6]">
                Shanghai Headquarters
              </div>
              <h2 className="font-display text-2xl font-medium text-[#071A33]">
                Connect with Our Valuation &amp; Cross-Border Team
              </h2>
              <div className="space-y-2 pt-2 text-[14px] text-neutral-700">
                <div className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#1447A6] shrink-0 mt-1" />
                  <span>8F, 738 Shenjianong Road, Pudong New Area, Shanghai 200135, P.R. China</span>
                </div>
                <div className="flex items-center gap-2.5 tabular">
                  <Phone className="w-4 h-4 text-[#1447A6] shrink-0" />
                  <a href="tel:+862168877288" className="hover:text-[#1447A6] transition-colors">
                    {HQ_PHONE_DISPLAY}
                  </a>
                  <span className="text-neutral-400">· Fax: +86-21-68877020</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Mail className="w-4 h-4 text-[#1447A6] shrink-0" />
                  <a
                    href={`mailto:${HQ_EMAIL_ADDRESS}`}
                    className="hover:text-[#1447A6] transition-colors"
                  >
                    {HQ_EMAIL_ADDRESS}
                  </a>
                </div>
              </div>
            </div>
            <div className="lg:col-span-5 flex flex-wrap lg:justify-end gap-3">
              <a
                href={`mailto:${HQ_EMAIL_ADDRESS}?subject=${encodeURIComponent(
                  'International Valuation Inquiry — Shanghai Lixin Appraisal',
                )}`}
                className="inline-flex items-center gap-1.5 h-10 px-5 rounded-lg text-[13px] font-medium text-white bg-[#071A33] hover:bg-[#1447A6] whitespace-nowrap transition-colors"
              >
                Send Inquiry Email
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
              <button
                type="button"
                onClick={() => navigate('home')}
                className="inline-flex items-center gap-1.5 h-10 px-4 rounded-lg text-[13px] font-medium text-[#071A33] bg-[#F5F6F8] border border-black/[0.1] hover:border-[#1447A6] whitespace-nowrap cursor-pointer transition-colors"
              >
                Chinese Site (中文)
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
