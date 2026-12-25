import React, { useState } from 'react';
import { ArrowRight, ArrowUpRight, ChevronDown, Landmark } from 'lucide-react';
import {
  ECONOMIC_BEHAVIOR_ROUTES,
  HERO_IMAGE,
  INDUSTRIAL_TECH_IMAGE,
  INSIGHT_ARTICLES,
  MINING_ENERGY_IMAGE,
  PAN_CALLIGRAPHY_IMAGE,
  PAN_PORTRAIT_IMAGE,
  PRACTICE_AREAS,
} from '../data/lixinData';
import { CLIENT_LOGO_SIZE_CLASS, EDITORIAL_STATS, FEATURED_CLIENTS, INTERNATIONAL_PROJECTS } from '../data/homeHighlights';
import { HomeExperts } from '../components/HomeExperts';
import { ProjectIllustration } from '../components/ProjectIllustration';
import { navigate } from '../lib/router';

function focusExperts() {
  const section = document.getElementById('experts');
  section?.focus({ preventScroll: true });
  section?.scrollIntoView({ block: 'start' });
}

const primaryAction = 'inline-flex items-center justify-center gap-2 min-h-11 rounded-[4px] px-6 text-sm font-medium cursor-pointer bg-[#144098] text-white hover:bg-[#0E3074] transition-colors whitespace-nowrap shrink-0';

const PRACTICE_SHORT_BASIS: Record<string, string> = {
  'outbound-valuation': 'IVS国际准则 · ODI备案',
  'real-estate-land': '一级估价 · 公募REITs',
  'data-intangible': '数据入表 · 专利作价',
  'performance-credit': '预算绩效 · 主体资信',
};

export const HomePage: React.FC = () => {
  const [heroImgFailed, setHeroImgFailed] = useState(false);

  const enterprisePractice =
    PRACTICE_AREAS.find((p) => p.id === 'enterprise-valuation') ?? PRACTICE_AREAS[0];
  const miningPractice =
    PRACTICE_AREAS.find((p) => p.id === 'mining-resources') ?? PRACTICE_AREAS[3];
  const secondaryPractices = PRACTICE_AREAS.filter(
    (p) => p.id !== enterprisePractice.id && p.id !== miningPractice.id,
  );

  const leadInsight = INSIGHT_ARTICLES[0];
  const secondaryInsights = INSIGHT_ARTICLES.slice(1, 4);

  return (
    <div className="flex flex-col">
      {/* Hero Banner: Unified Full-Bleed Sunlit Panorama with Bright Daylight Veil */}
      <section className="relative w-full mt-14 overflow-hidden bg-[#DCEAF8] border-b border-[#144098]/12">
        <div className="relative w-full sm:min-h-[500px] lg:h-[600px] xl:h-[640px] 2xl:h-[700px] flex flex-col sm:flex-row items-stretch sm:items-center">
          {/* Desktop / Tablet full-bleed sunlit Lujiazui skyline */}
          {!heroImgFailed ? (
            <img
              src={HERO_IMAGE}
              alt="晴空下的上海陆家嘴金融区与黄浦江全景"
              referrerPolicy="no-referrer"
              onError={() => setHeroImgFailed(true)}
              className="hidden sm:block absolute inset-0 w-full h-full object-cover object-[50%_26%] 2xl:object-[50%_18%]"
            />
          ) : (
            <div className="hidden sm:flex absolute inset-0 items-center justify-center bg-[#DCEAF8] text-[#144098]/25">
              <Landmark className="w-24 h-24" />
            </div>
          )}

          {/* Bright daylight atmospheric fade — keeps text razor-sharp while leaving the towers 100% sunlit */}
          <div
            aria-hidden="true"
            className="absolute inset-0 hidden sm:block bg-[linear-gradient(90deg,rgba(255,255,255,0.94)_0%,rgba(255,255,255,0.88)_26%,rgba(248,252,255,0.68)_39%,rgba(244,249,255,0.22)_51%,rgba(255,255,255,0)_62%)]"
          />
          {/* Subtle top mist seam kissing the white navbar */}
          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-16 hidden sm:block bg-gradient-to-b from-white/35 to-transparent"
          />

          {/* Integrated editorial headline & CTA */}
          <div className="relative z-10 w-full max-w-[1280px] mx-auto px-4 pt-8 pb-6 sm:py-14 lg:py-0 max-sm:bg-gradient-to-b max-sm:from-white max-sm:via-[#F5FAFF] max-sm:to-[#E3F0FC]">
            <div className="hero-reveal max-w-[540px] flex flex-col items-start gap-4 sm:gap-5">
              <p className="flex items-center gap-2.5 text-xs sm:text-[13px] font-medium tracking-wide text-[#144098]">
                <span className="lixin-rule text-accent" aria-hidden="true" />
                上海立信资产评估有限公司
              </p>

              <h1 className="font-display text-[clamp(1.95rem,8vw,2.55rem)] sm:text-[clamp(2.5rem,3.9vw,3.35rem)] leading-[1.16] font-medium tracking-tight text-[#071A33] [text-wrap:balance]">
                评定当下价值之实，<br className="hidden sm:inline" />
                估算未来发展之势
              </h1>

              <p className="text-sm sm:text-[15px] leading-[1.7] text-[#1E314A] max-w-[34em]">
                <span className="sm:whitespace-nowrap">承袭1927年“立信”品牌，全国首批证券期货评估资质，</span>
                <br className="hidden sm:inline" />
                <span className="sm:whitespace-nowrap">国际评估准则理事会（IVSC）成员机构。</span>
              </p>

              <div className="pt-1 flex flex-wrap gap-3">
                <button type="button" onClick={() => navigate('about')} className={primaryAction}>
                  了解立信 <ArrowRight className="size-4" />
                </button>
                <button
                  type="button"
                  onClick={focusExperts}
                  className="inline-flex items-center justify-center gap-2 min-h-11 rounded-[4px] px-5 text-sm font-medium cursor-pointer bg-white/92 backdrop-blur-[2px] border border-[#144098]/25 text-[#071A33] hover:bg-white hover:border-[#144098] hover:text-[#144098] transition-colors whitespace-nowrap shrink-0"
                >
                  咨询评估专家 <ArrowRight className="size-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Mobile seamless sunlit skyline beneath soft sky gradient */}
          <div className="sm:hidden relative w-full aspect-[16/9] overflow-hidden bg-[#DCEAF8]">
            {!heroImgFailed ? (
              <img
                src={HERO_IMAGE}
                alt="晴空下的上海陆家嘴金融区与黄浦江全景"
                referrerPolicy="no-referrer"
                onError={() => setHeroImgFailed(true)}
                className="w-full h-full object-cover object-center"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-[#144098]/25">
                <Landmark className="w-16 h-16" />
              </div>
            )}
            <div
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-10 bg-gradient-to-b from-[#E3F0FC] to-transparent"
            />
          </div>
        </div>
      </section>

      {/* Band 1: Full-Bleed Editorial Authority Stat Strip */}
      <section className="w-full bg-white border-b border-black/[0.08]">
        <div className="max-w-[1280px] mx-auto px-4 py-6 sm:py-8 lg:py-10">
          <div className="grid grid-cols-2 lg:grid-cols-4">
            {EDITORIAL_STATS.map((stat, idx) => (
              <div
                key={stat.label}
                className={`space-y-1 border-black/[0.08] ${
                  idx % 2 === 1 ? 'border-l pl-4' : 'pr-4'
                } ${
                  idx >= 2 ? 'border-t pt-4 mt-4 lg:mt-0 lg:border-t-0 lg:pt-1' : 'pb-1 lg:pt-1'
                } ${
                  idx === 0
                    ? 'lg:border-l-0 lg:pl-0 lg:pr-6'
                    : idx === EDITORIAL_STATS.length - 1
                    ? 'lg:border-l lg:pl-6 lg:pr-0'
                    : 'lg:border-l lg:px-6'
                }`}
              >
                <div className="font-display text-[clamp(22px,7vw,30px)] lg:text-[36px] font-medium tracking-tight leading-none text-[#071A33] tabular">
                  {stat.figure}
                </div>
                <div className="text-[13px] font-medium text-[#144098] pt-1">{stat.label}</div>
                <p className="text-xs leading-snug text-neutral-600">{stat.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="clients-title" className="bg-white py-7 sm:py-10 lg:py-12">
        <div className="max-w-[1280px] mx-auto px-4">
          <h2 id="clients-title" className="lixin-heading font-display text-2xl lg:text-[28px] font-medium text-[#071A33]">
            代表性服务客户
          </h2>
          <ul className="mt-6 grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-6 gap-px bg-slate-200">
            {FEATURED_CLIENTS.map(([logo, name]) => (
              <li key={logo} className="flex items-center justify-center h-16 sm:h-24 lg:h-28 bg-white px-4">
                <img src={`/src/assets/images/clients/${logo}.webp`} alt={name} loading="lazy"
                  className={`w-full ${CLIENT_LOGO_SIZE_CLASS[logo] ?? 'max-w-28 h-10 sm:h-14'} object-contain saturate-50 hover:saturate-100 transition-[filter]`} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="international-projects" className="bg-[#EEF3FA] py-8 sm:py-10 lg:py-12">
        <div className="max-w-[1280px] mx-auto px-4">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
            <h2 id="international-projects" className="lixin-heading font-display text-2xl lg:text-[28px] font-medium text-[#071A33]">
              跨越国界的价值判断
            </h2>
            <div className="flex gap-5 text-[13px] text-[#144098]">
              <button type="button" onClick={() => navigate('members')} className="cursor-pointer hover:underline">立信成员网络</button>
              <button type="button" onClick={() => navigate('mandates')} className="inline-flex items-center gap-1 cursor-pointer hover:underline">
                查看公司业绩 <ArrowRight className="size-4" />
              </button>
            </div>
          </div>
          <div className="grid md:grid-cols-3 gap-3 lg:gap-5 items-start">
            {INTERNATIONAL_PROJECTS.map(project => (
              <details key={project.subject} className="group bg-white rounded-lg overflow-hidden">
                <summary className="list-none cursor-pointer max-md:flex max-md:items-center [&::-webkit-details-marker]:hidden focus-visible:outline-offset-[-3px]">
                  <div className="relative flex items-center h-28 max-md:w-[30%] max-md:h-24 max-md:shrink-0 max-md:[&>svg]:h-auto max-md:[&>svg]:w-[116%] max-md:[&>svg]:max-w-none overflow-hidden bg-[linear-gradient(135deg,#144098_0%,#1F66C9_58%,#3B89E6_100%)]">
                    <ProjectIllustration subject={project.subject} />
                    <span className="hidden md:block relative pl-5 pr-10 py-2 text-sm font-medium text-white bg-gradient-to-r from-[#0F3C8F]/85 via-[#144098]/55 to-transparent">
                      {project.category}
                    </span>
                  </div>
                  <div className="px-3 py-3 md:px-4 md:py-5">
                    <span className="md:hidden text-xs text-slate-600">{project.category}</span>
                    <h3 className="font-display text-base md:text-lg lg:text-xl font-medium text-[#071A33] group-hover:text-[#144098]">{project.title}</h3>
                    <div className="flex items-center gap-1 mt-1 md:mt-3 text-[13px] text-[#144098]">
                      <span className="group-open:hidden">查看项目</span>
                      <span className="hidden group-open:inline">收起项目</span>
                      <ChevronDown className="size-4 group-open:rotate-180" />
                    </div>
                  </div>
                </summary>
                <p className="mx-4 border-t border-black/10 py-4 text-sm leading-7 text-neutral-700">{project.detail}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Band 3: Big-Four Style Practice Architecture (2 Flagship Media Cards + 4-Col Rule Matrix) */}
      <section className="w-full bg-white border-y border-black/[0.08] py-8 sm:py-12 lg:py-14">
        <div className="max-w-[1280px] mx-auto px-4 space-y-4 sm:space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-4 border-b border-black/[0.08]">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="lixin-rule text-accent" aria-hidden="true" />
                <span className="text-xs font-medium tracking-wide text-[#144098]">
                  专业服务领域
                </span>
              </div>
              <h2 className="font-display text-2xl lg:text-[28px] font-medium tracking-tight leading-tight text-[#071A33]">
                按业务需求选择评估服务
              </h2>
            </div>

            <button
              type="button"
              onClick={() => navigate('practices')}
              className="group inline-flex items-center gap-1 text-[13px] font-medium text-[#071A33] hover:text-[#144098] whitespace-nowrap shrink-0 self-start sm:self-auto cursor-pointer transition-colors"
            >
              全部服务领域
              <ArrowUpRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </div>

          <div role="group" aria-label="按经济行为快速直达" className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-px bg-slate-200 rounded-lg overflow-hidden border border-slate-200">
            {ECONOMIC_BEHAVIOR_ROUTES.map(item => (
              <button key={item.id} type="button" onClick={() => navigate(item.targetPage, item.query)}
                className="flex items-center justify-between gap-1 bg-slate-50 hover:bg-blue-50 px-3 py-4 text-left text-[13px] font-medium text-[#144098] cursor-pointer focus-visible:outline-offset-[-2px]">
                {item.label} <ArrowRight className="size-3.5 shrink-0" />
              </button>
            ))}
          </div>

          {/* Top Tier: 2 Flagship Full-Bleed Architectural Cards (No Gray Outer Tray) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              {
                practice: enterprisePractice,
                img: INDUSTRIAL_TECH_IMAGE,
                alt: '现代科研与精密制造产业园区建筑立面',
                tag: '全国首批证券期货评估资质',
                scopeNote: '改制上市 · 并购重组 · 商誉减值及PPA',
              },
              {
                practice: miningPractice,
                img: MINING_ENERGY_IMAGE,
                alt: '现代矿产资源开发与清洁能源工程航拍实景',
                tag: '沪上少数资产与矿权双资质',
                scopeNote: '出让收益 · 资源储量估值 · 涉矿司法鉴定',
              },
            ].map(({ practice, img, alt, tag, scopeNote }) => (
              <button
                key={practice.id}
                type="button"
                onClick={() => navigate('practices', { id: practice.id })}
                className="group bg-white border border-black/[0.08] hover:border-[#144098]/50 rounded-lg overflow-hidden text-left flex flex-col cursor-pointer shadow-[0_1px_2px_rgba(0,0,0,0.03)] transition-all duration-200 ease-out active:scale-[0.995]"
              >
                <div className="relative w-full h-24 md:h-auto md:aspect-[2/1] overflow-hidden bg-[#EEF3FA]">
                  <img
                    src={img}
                    alt={alt}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#0B2C66]/45 via-transparent to-transparent"
                  />
                  <div className="absolute inset-x-0 bottom-0 px-4 sm:px-5 pb-3.5 sm:pb-4 flex flex-col items-start lg:flex-row lg:items-center lg:justify-between gap-1.5">
                    <span className="inline-flex items-center px-2.5 py-1 rounded text-xs font-medium bg-white/95 text-[#144098] shadow-xs">
                      {tag}
                    </span>
                    <span className="text-xs font-medium text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.45)] leading-snug">{scopeNote}</span>
                  </div>
                </div>

                <div className="p-4 lg:p-6 flex-1 flex flex-col justify-between gap-2 lg:gap-4 border-t-2 border-t-[#144098]/80 group-hover:border-t-[#144098] transition-colors">
                  <div className="space-y-2">
                    <div className="hidden sm:block text-xs font-medium tracking-wide text-[#144098]">
                      {practice.categoryLabel}
                    </div>
                    <h3 className="font-display text-xl font-medium tracking-tight leading-snug text-[#071A33] group-hover:text-[#144098] transition-colors">
                      {practice.title}
                    </h3>
                    <p className="text-[13px] leading-relaxed text-neutral-600 hidden sm:line-clamp-2">
                      {practice.summary}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-black/[0.06] hidden lg:flex items-center justify-between gap-3">
                    <span className="text-xs text-neutral-500 truncate">
                      {practice.regulatoryBasis}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-[#071A33] group-hover:text-[#144098] whitespace-nowrap shrink-0 transition-colors">
                      查看详情
                      <ArrowRight className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </div>
              </button>
            ))}
          </div>

          {/* Bottom Tier: Seamless 4-Column Architectural Rule Grid */}
          <div className="border border-black/[0.08] rounded-lg overflow-hidden bg-white shadow-[0_1px_2px_rgba(0,0,0,0.02)]">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
              {secondaryPractices.map((practice, idx) => (
                <button
                  key={practice.id}
                  type="button"
                  onClick={() => navigate('practices', { id: practice.id })}
                  className={`group relative px-4 py-3 lg:p-5 text-left flex flex-col justify-between lg:gap-4 bg-white hover:bg-[#F8FAFC] cursor-pointer transition-colors duration-150 border-black/[0.08] before:content-[''] before:absolute before:inset-x-0 before:top-0 before:h-[2px] before:bg-transparent hover:before:bg-[#144098] before:transition-colors ${
                    idx > 0 ? 'border-t' : ''
                  } ${idx % 2 === 1 ? 'sm:border-l' : ''} ${
                    idx === 1 ? 'sm:border-t-0' : ''
                  } ${
                    idx === 0 ? 'lg:border-l-0' : 'lg:border-l lg:border-t-0'
                  }`}
                >
                  <div className="space-y-2.5">
                    <div className="hidden sm:flex items-center justify-between gap-2">
                      <span className="text-xs font-medium text-[#144098]">
                        {practice.categoryLabel}
                      </span>
                      <span className="text-xs font-medium text-neutral-400 tabular">
                        {`0${idx + 3}`}
                      </span>
                    </div>

                    <div className="space-y-1.5">
                      <h3 className="font-display text-[17px] font-medium tracking-tight leading-snug text-[#071A33] group-hover:text-[#144098] transition-colors">
                        {practice.title}
                      </h3>
                      <p className="text-xs leading-relaxed text-neutral-600 hidden lg:line-clamp-2">
                        {practice.summary}
                      </p>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-black/[0.06] hidden lg:flex items-center justify-between gap-2">
                    <span className="text-xs text-neutral-500 truncate">
                      {PRACTICE_SHORT_BASIS[practice.id] ?? practice.categoryLabel}
                    </span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#071A33] group-hover:text-[#144098] group-hover:translate-x-0.5 shrink-0 transition-all" />
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="quality-title" className="bg-[#EEF4FC] border-y border-[#144098]/12 text-[#071A33] py-8 sm:py-12 lg:py-16">
        <div className="max-w-[1280px] mx-auto px-4 grid lg:grid-cols-12 gap-4 sm:gap-8 lg:gap-12">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-2 text-xs font-medium tracking-widest text-[#144098]">
              <span aria-hidden="true" className="lixin-rule text-accent" />
              质量控制
            </div>
            <h2 id="quality-title" className="mt-4 font-display text-2xl lg:text-[30px] font-medium leading-snug text-[#071A33] text-balance">
              每一份评估报告，都经过三级审核
            </h2>
            <p className="mt-4 text-sm leading-7 text-slate-600">
              1998年，立信建立 ISO 9001 品质管理体系，通过香港品质保证局认证。
            </p>
            <button type="button" onClick={() => navigate('about', { tab: 'governance' })}
              className="mt-4 inline-flex items-center gap-2 min-h-11 text-sm font-medium text-[#144098] hover:text-[#0E3074] hover:underline cursor-pointer">
              了解组织架构与质控体系 <ArrowRight className="size-4" />
            </button>
          </div>
          <div className="lg:col-span-7">
            <ol className="flex gap-2 sm:gap-0">
              {['项目经理', '总评估师', '法定代表人'].map((role, index) => (
                <li key={role} className="flex-1 space-y-2 sm:space-y-3">
                  <div className="flex items-center gap-4 sm:pr-4" aria-hidden="true">
                    <span className="font-display text-3xl text-[#144098] leading-none tabular-nums">0{index + 1}</span>
                    {index < 2 && <span className="flex-1 h-px bg-[#144098]/25" />}
                  </div>
                  <div className="text-sm font-medium text-[#144098]">{['一级审核', '二级审核', '三级审核'][index]}</div>
                  <div className="font-display text-base sm:text-xl font-medium text-[#071A33]">{role}</div>
                </li>
              ))}
            </ol>
            <div className="mt-6 border-t border-[#144098]/15 pt-5">
              <h3 className="font-medium text-[#071A33]">评估报告与工作底稿评分</h3>
              <p className="mt-2 text-sm leading-7 text-slate-600">
                立信制定了《评估报告打分依据》和《工作底稿评分标准》，由质量管理办公室和总师室对每份报告进行评分。
              </p>
            </div>
          </div>
        </div>
      </section>

      <HomeExperts />

      <section aria-labelledby="heritage-title" className="bg-[#F1F4F8] py-8 sm:py-12 lg:py-16">
        <div className="max-w-[1280px] mx-auto px-4 grid lg:grid-cols-12 gap-5 sm:gap-8 lg:gap-14 items-center">
          <figure className="lg:col-span-5">
            <div className="grid grid-cols-[2fr_3fr] items-center gap-5 sm:gap-8 max-w-[280px] sm:max-w-md mx-auto">
              <img src={PAN_PORTRAIT_IMAGE} width={212} height={278} alt="潘序伦博士肖像" loading="lazy"
                className="w-full grayscale bg-white p-1.5 shadow-sm" />
              <img src={PAN_CALLIGRAPHY_IMAGE} width={351} height={452} alt="潘序伦博士题词手迹" loading="lazy"
                className="w-full max-h-60 object-contain mix-blend-multiply" />
            </div>
            <figcaption className="text-center text-xs text-slate-600 mt-4">潘序伦（1893–1985）与题词手迹</figcaption>
          </figure>
          <div className="lg:col-span-7 text-[#071A33]">
            <h2 id="heritage-title" className="lixin-heading font-display text-2xl lg:text-[28px] font-medium">立信精神，薪火相传</h2>
            <blockquote className="mt-3 font-display text-lg text-[#144098] text-balance">
              信以立志，信以守身，信以处事，信以待人。
            </blockquote>
            <ol className="mt-4 grid sm:grid-cols-3 gap-2 border-y border-slate-300 py-3 sm:py-5">
              {[
                ['1927', '“立信”品牌肇始'],
                ['1996', '上海立信资产评估有限公司成立'],
                ['2026', '资产评估执业三十载'],
              ].map(([year, milestone]) => (
                <li key={year} className="flex items-center sm:items-start sm:flex-col gap-3 sm:gap-1">
                  <span className="font-display text-2xl tabular-nums text-[#144098]">{year}</span>
                  <span className="text-sm">{milestone}</span>
                </li>
              ))}
            </ol>
            <dl className="mt-4 space-y-3 text-sm leading-6 text-slate-700">
              {[
                ['评', '核实资产权属、经营状况和财务数据。'],
                ['估', '结合市场证据、未来收益与风险，判断基准日的资产价值。'],
              ].map(([term, meaning]) => (
                <div key={term} className="flex items-baseline gap-3">
                  <dt className="font-display text-xl text-accent">{term}</dt>
                  <dd>{meaning}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section className="w-full bg-white py-8 sm:py-12 lg:py-14">
        <div className="max-w-[1280px] mx-auto px-4 space-y-4 sm:space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-4 border-b border-black/[0.08]">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="lixin-rule text-accent" aria-hidden="true" />
                <span className="text-xs font-medium tracking-wide text-[#144098]">
                  新闻中心与洞察
                </span>
              </div>
              <h2 className="font-display text-2xl lg:text-[28px] font-medium tracking-tight leading-tight text-[#071A33]">
                前沿专业研究与立信要闻
              </h2>
            </div>

            <button
              type="button"
              onClick={() => navigate('insights')}
              className="group inline-flex items-center gap-1 text-[13px] font-medium text-[#071A33] hover:text-[#144098] whitespace-nowrap shrink-0 self-start sm:self-auto cursor-pointer transition-colors"
            >
              进入新闻中心
              <ArrowUpRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
            {/* Lead Feature Article Card */}
            <button
              type="button"
              onClick={() => navigate('insights', { article: leadInsight.id })}
              className="group lg:col-span-7 bg-white border border-black/[0.08] hover:border-[#144098]/50 rounded-lg overflow-hidden text-left flex flex-col cursor-pointer shadow-[0_1px_2px_rgba(0,0,0,0.03)] transition-all duration-200 ease-out active:scale-[0.995]"
            >
              <div className="relative w-full aspect-[2.5/1] md:aspect-[3/1] lg:aspect-[2/1] overflow-hidden bg-[#EEF3FA]">
                {leadInsight.image && (
                  <img
                    src={leadInsight.image}
                    alt={leadInsight.imageAlt ?? leadInsight.title}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                )}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#0B2C66]/20 via-transparent to-transparent"
                />
                <span className="absolute top-4 left-4 inline-flex items-center px-2.5 py-1 rounded text-xs font-medium bg-white/95 text-[#144098] shadow-xs">
                  {leadInsight.category}
                </span>
              </div>

              <div className="p-4 lg:p-6 flex-1 flex flex-col justify-between gap-2 lg:gap-4 border-t-2 border-t-[#144098]/80 group-hover:border-t-[#144098] transition-colors">
                <div className="space-y-2">
                  <div className="text-xs text-neutral-500 tabular">
                    <span>{leadInsight.date}</span>
                    {' · '}
                    <span>{leadInsight.readTime}</span>
                    {' · '}
                    <span>{leadInsight.author}</span>
                  </div>
                  <h3 className="font-display text-xl lg:text-[22px] font-medium tracking-tight leading-snug text-[#071A33] group-hover:text-[#144098] transition-colors">
                    {leadInsight.title}
                  </h3>
                  <p className="text-[13px] leading-relaxed text-neutral-600 hidden sm:line-clamp-2">
                    {leadInsight.excerpt}
                  </p>
                </div>

                <div className="pt-3 border-t border-black/[0.06] inline-flex items-center gap-1 text-xs font-medium text-[#144098]">
                  阅读全文
                  <ArrowRight className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-0.5" />
                </div>
              </div>
            </button>

            {/* Right Editorial Headline Ledger */}
            <div className="lg:col-span-5 bg-white border border-black/[0.08] border-t-2 border-t-[#144098] rounded-lg overflow-hidden shadow-[0_1px_2px_rgba(0,0,0,0.03)] flex flex-col">
              <div className="px-5 py-3.5 border-b border-black/[0.08] hidden lg:flex items-center justify-between gap-2 bg-[#F8FAFC]">
                <span className="text-xs font-medium text-[#071A33]">精选动态与专业视角</span>
                <span className="text-xs text-neutral-500 tabular">
                  {secondaryInsights[0]?.date.slice(0, 7)}
                </span>
              </div>

              <div className="flex-1 flex flex-col divide-y divide-black/[0.08]">
                {secondaryInsights.map((article) => (
                  <button
                    key={article.id}
                    type="button"
                    onClick={() => navigate('insights', { article: article.id })}
                    className="group flex-1 px-4 py-3 lg:p-5 text-left flex flex-col justify-between gap-2.5 hover:bg-[#F8FAFC] cursor-pointer transition-colors duration-150"
                  >
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between gap-2 text-xs tabular">
                        <span className="text-[#144098] font-medium">{article.category}</span>
                        <span className="text-neutral-500">{article.date}</span>
                      </div>
                      <h3 className="font-display text-[16px] font-medium tracking-tight leading-snug text-[#071A33] group-hover:text-[#144098] transition-colors">
                        {article.title}
                      </h3>
                      <p className="text-xs leading-relaxed text-neutral-600 hidden lg:line-clamp-2">
                        {article.excerpt}
                      </p>
                    </div>
                    <div className="hidden lg:inline-flex items-center gap-1 text-xs font-medium text-[#071A33] group-hover:text-[#144098] transition-colors">
                      阅读详情
                      <ArrowRight className="w-3 h-3 transition-transform duration-150 group-hover:translate-x-0.5" />
                    </div>
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={() => navigate('insights')}
                className="px-5 py-3 border-t border-black/[0.08] bg-[#F8FAFC] hover:bg-[#EEF2F6] text-left hidden lg:flex items-center justify-between gap-2 text-xs font-medium text-[#071A33] hover:text-[#144098] cursor-pointer transition-colors"
              >
                <span>浏览全部立信新闻与专业研究</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="contact-title" className="bg-[#EEF3FA] border-t border-black/[0.08] py-10 sm:py-12 lg:py-14 text-[#071A33]">
        <div className="max-w-[1280px] mx-auto px-4 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 mb-3">
              <span className="lixin-rule text-accent" aria-hidden="true" />
              <span className="text-xs font-medium tracking-wide text-[#144098]">联系立信</span>
            </div>
            <h2 id="contact-title" className="font-display text-2xl lg:text-[28px] font-medium text-[#071A33] text-balance">为您的重大决策，提供专业的价值判断</h2>
            <p className="mt-3 text-sm leading-6 text-neutral-600">从企业并购、跨境投资到国资改革与无形资产评估，欢迎与立信团队交流项目需求。</p>
            <p className="mt-3 text-xs sm:text-sm leading-6 text-[#144098] break-keep max-[360px]:[word-spacing:-2px]">
              独立执业 · 利益冲突排查 · 商业秘密保护 · 三级审核
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0 max-[360px]:flex-col">
            <button
              type="button"
              onClick={focusExperts}
              className="inline-flex items-center justify-center gap-2 min-h-11 rounded-lg px-5 text-sm font-medium cursor-pointer bg-[#144098] text-white hover:bg-[#0E3074] transition-colors"
            >
              咨询评估专家 <ArrowRight className="size-4" />
            </button>
            <button
              type="button"
              onClick={() => navigate('contact', { section: 'offices' })}
              className="inline-flex items-center justify-center gap-2 min-h-11 rounded-lg px-5 text-sm font-medium cursor-pointer bg-white border border-black/[0.14] text-[#071A33] hover:border-[#144098] hover:text-[#144098] transition-colors"
            >
              浏览全国分支机构 <ArrowRight className="size-4" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
