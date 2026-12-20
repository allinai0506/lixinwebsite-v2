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
import { HomeExperts } from '../components/HomeExperts';
import { ProjectIllustration } from '../components/ProjectIllustration';
import { navigate } from '../lib/router';

const EDITORIAL_STATS = [
  {
    figure: '三十载',
    label: '1996年创立于上海',
    detail: '承袭1927年潘序伦“立信”品牌，全国首批证券期货评估机构之一',
  },
  {
    figure: '6大洲39国',
    label: '全球项目经验',
    detail: '已完成数百项境外评估及咨询项目，涉及半导体、矿业和港口等领域',
  },
  {
    figure: '连续3年',
    label: '上海国资评估质量评价榜首',
    detail: '2021–2023年，上海市企业国有资产评估项目参与机构执业质量综合评价第一',
  },
  {
    figure: 'IVSC',
    label: '国际评估准则理事会成员',
    detail: '2025年加入，增进与全球客户及合作伙伴的互信',
  },
];

// 公司介绍第 24 页（印刷页码 22），仅展示画册已列明的客户。
const FEATURED_CLIENTS = [
  ['cmg', '招商局集团'],
  ['cccc', '中国交建'],
  ['crrc', '中国中车'],
  ['baowu', '中国宝武'],
  ['huaneng', '中国华能'],
  ['sinopharm', '国药集团'],
  ['cosco', '中远海运'],
  ['minmetals', '中国五矿'],
  ['volkswagen', '大众汽车'],
  ['lenovo', '联想集团'],
  ['ibm', 'IBM'],
  ['willsemi', '韦尔股份'],
];

const INTERNATIONAL_PROJECTS = [
  {
    subject: 'chip',
    category: '半导体跨境并购',
    title: '韦尔股份收购北京豪威',
    detail: '2019年，立信承办韦尔股份发行股份收购北京豪威项目。标的资产分布于美国、新加坡等多个国家和地区。项目通过证监会并购重组委第21次会议审核。',
  },
  {
    subject: 'mine',
    category: '境外采矿权评估',
    title: '南非帕拉博拉铜矿',
    detail: '2016年，立信受宣化工程机械股份有限公司委托，评估南非帕拉博拉铜矿采矿权。该重组项目获证监会无条件通过，并获《新财富》当年“海外最佳并购项目”。',
  },
  {
    subject: 'port',
    category: '港口基础设施评估',
    title: '比利时泽布吕赫港口',
    detail: '受上海国际港务集团委托，立信团队赴比利时开展泽布吕赫港口调研和评估。评估结果获得港务局和境外机构认可。',
  },
] as const;

function focusExperts() {
  const section = document.getElementById('experts');
  section?.focus({ preventScroll: true });
  section?.scrollIntoView({ block: 'start' });
}

const primaryAction = 'inline-flex items-center justify-center gap-2 min-h-11 rounded-lg px-4 text-sm font-medium cursor-pointer bg-white text-[#071A33] hover:bg-blue-50';
const secondaryAction = 'inline-flex items-center justify-center gap-2 min-h-11 rounded-lg px-4 text-sm font-medium cursor-pointer border border-white/60 text-white hover:bg-white/10';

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
      {/* Hero Banner */}
      <section className="relative w-full min-h-[56svh] sm:min-h-[66dvh] lg:min-h-[74dvh] flex items-center bg-[#071A33] overflow-hidden">
        {!heroImgFailed ? (
          <img
            src={HERO_IMAGE}
            alt="上海浦东陆家嘴金融区与外滩建筑立面"
            referrerPolicy="no-referrer"
            onError={() => setHeroImgFailed(true)}
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center text-white/40">
            <Landmark className="w-20 h-20" />
          </div>
        )}

        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#071A33]/65 to-transparent"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#071A33]/92 via-[#071A33]/77 to-[#071A33]/56"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#071A33]/72 to-transparent"
        />

        <div className="relative z-10 w-full max-w-[1280px] mx-auto px-4 pt-20 pb-10 lg:pt-24 lg:pb-12">
          <div className="hero-reveal max-w-3xl flex flex-col items-start gap-3">
            <div className="flex flex-col gap-3">
              <h1 className="font-display text-[clamp(1.75rem,8vw,2.25rem)] sm:text-[clamp(2rem,4.4vw,3.5rem)] leading-[1.12] font-medium tracking-tight text-white [text-wrap:balance]">
                评定当下价值之实，估算未来发展之势
              </h1>
              <p className="text-sm leading-relaxed text-white/90 max-w-[56ch]">
                承袭1927年“立信”品牌，全国首批证券期货评估资质，国际评估准则理事会（IVSC）成员机构。
              </p>
            </div>

            <div className="mt-3 flex flex-wrap gap-3">
              <button type="button" onClick={() => navigate('about')} className={primaryAction}>
                了解立信 <ArrowRight className="size-4" />
              </button>
              <button type="button" onClick={focusExperts} className={secondaryAction}>
                咨询评估专家 <ArrowRight className="size-4" />
              </button>
            </div>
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
                <div className="text-[13px] font-medium text-[#1447A6] pt-1">{stat.label}</div>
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
              <li key={logo} className="flex items-center justify-center h-16 sm:h-24 lg:h-28 bg-white px-3">
                <img src={`/src/assets/images/clients/${logo}.webp`} alt={name} loading="lazy"
                  className="w-full max-w-28 h-10 sm:h-14 object-contain saturate-50 hover:saturate-100 transition-[filter]" />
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
            <div className="flex gap-5 text-[13px] text-[#1447A6]">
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
                  <div className="relative flex items-center h-28 max-md:w-[30%] max-md:h-24 max-md:shrink-0 max-md:[&>svg]:h-auto max-md:[&>svg]:w-[116%] max-md:[&>svg]:max-w-none overflow-hidden bg-gradient-to-r from-[#071A33] to-[#15477c]">
                    <ProjectIllustration subject={project.subject} />
                    <span className="hidden md:block relative pl-5 pr-10 py-2 text-sm text-white bg-gradient-to-r from-[#071A33] via-[#092342] to-transparent">
                      {project.category}
                    </span>
                  </div>
                  <div className="px-3 py-3 md:px-4 md:py-5">
                    <span className="md:hidden text-xs text-slate-600">{project.category}</span>
                    <h3 className="font-display text-base md:text-lg lg:text-xl font-medium text-[#071A33] group-hover:text-[#1447A6]">{project.title}</h3>
                    <div className="flex items-center gap-1 mt-1 md:mt-3 text-[13px] text-[#1447A6]">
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
                <span className="text-xs font-medium tracking-wide text-[#1447A6]">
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
              className="group inline-flex items-center gap-1 text-[13px] font-medium text-[#071A33] hover:text-[#1447A6] whitespace-nowrap shrink-0 self-start sm:self-auto cursor-pointer transition-colors"
            >
              全部服务领域
              <ArrowUpRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </div>

          <div role="group" aria-label="按经济行为快速直达" className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-px bg-slate-200 rounded-lg overflow-hidden border border-slate-200">
            {ECONOMIC_BEHAVIOR_ROUTES.map(item => (
              <button key={item.id} type="button" onClick={() => navigate(item.targetPage, item.query)}
                className="flex items-center justify-between gap-1 bg-slate-50 hover:bg-blue-50 px-3 py-4 text-left text-[13px] font-medium text-[#1447A6] cursor-pointer focus-visible:outline-offset-[-2px]">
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
                className="group bg-white border border-black/[0.08] hover:border-[#1447A6]/50 rounded-lg overflow-hidden text-left flex flex-col cursor-pointer shadow-[0_1px_2px_rgba(0,0,0,0.03)] transition-all duration-200 ease-out active:scale-[0.995]"
              >
                <div className="relative w-full h-24 md:h-auto md:aspect-[2/1] overflow-hidden bg-[#071A33]">
                  <img
                    src={img}
                    alt={alt}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#071A33]/72 via-[#071A33]/12 to-transparent"
                  />
                  <div className="absolute inset-x-0 bottom-0 px-4 sm:px-5 pb-3.5 sm:pb-4 flex flex-col items-start lg:flex-row lg:items-center lg:justify-between gap-1.5">
                    <span className="inline-flex items-center px-2.5 py-1 rounded text-xs font-medium bg-[#071A33]/90 text-white border border-white/[0.18]">
                      {tag}
                    </span>
                    <span className="text-xs font-medium text-white/90 leading-snug">{scopeNote}</span>
                  </div>
                </div>

                <div className="p-4 lg:p-6 flex-1 flex flex-col justify-between gap-2 lg:gap-4 border-t-2 border-t-[#071A33] group-hover:border-t-[#1447A6] transition-colors">
                  <div className="space-y-2">
                    <div className="hidden sm:block text-xs font-medium tracking-wide text-[#1447A6]">
                      {practice.categoryLabel}
                    </div>
                    <h3 className="font-display text-xl font-medium tracking-tight leading-snug text-[#071A33] group-hover:text-[#1447A6] transition-colors">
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
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-[#071A33] group-hover:text-[#1447A6] whitespace-nowrap shrink-0 transition-colors">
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
                  className={`group relative px-4 py-3 lg:p-5 text-left flex flex-col justify-between lg:gap-4 bg-white hover:bg-[#F8FAFC] cursor-pointer transition-colors duration-150 border-black/[0.08] before:content-[''] before:absolute before:inset-x-0 before:top-0 before:h-[2px] before:bg-transparent hover:before:bg-[#1447A6] before:transition-colors ${
                    idx > 0 ? 'border-t' : ''
                  } ${idx % 2 === 1 ? 'sm:border-l' : ''} ${
                    idx === 1 ? 'sm:border-t-0' : ''
                  } ${
                    idx === 0 ? 'lg:border-l-0' : 'lg:border-l lg:border-t-0'
                  }`}
                >
                  <div className="space-y-2.5">
                    <div className="hidden sm:flex items-center justify-between gap-2">
                      <span className="text-xs font-medium text-[#1447A6]">
                        {practice.categoryLabel}
                      </span>
                      <span className="text-xs font-medium text-neutral-400 tabular">
                        {`0${idx + 3}`}
                      </span>
                    </div>

                    <div className="space-y-1.5">
                      <h3 className="font-display text-[17px] font-medium tracking-tight leading-snug text-[#071A33] group-hover:text-[#1447A6] transition-colors">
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
                    <ArrowRight className="w-3.5 h-3.5 text-[#071A33] group-hover:text-[#1447A6] group-hover:translate-x-0.5 shrink-0 transition-all" />
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="quality-title" className="bg-[#071A33] text-white py-8 sm:py-12 lg:py-16">
        <div className="max-w-[1280px] mx-auto px-4 grid lg:grid-cols-12 gap-4 sm:gap-8 lg:gap-12">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-2 text-xs tracking-widest text-blue-200">
              <span aria-hidden="true" className="lixin-rule" />
              质量控制
            </div>
            <h2 id="quality-title" className="mt-4 font-display text-2xl lg:text-[30px] leading-snug text-balance">
              每一份评估报告，都经过三级审核
            </h2>
            <p className="mt-4 text-sm leading-7 text-slate-300">
              1998年，立信建立 ISO 9001 品质管理体系，通过香港品质保证局认证。
            </p>
            <button type="button" onClick={() => navigate('about', { tab: 'governance' })}
              className="mt-4 inline-flex items-center gap-2 min-h-11 text-sm text-blue-200 hover:text-white cursor-pointer">
              了解组织架构与质控体系 <ArrowRight className="size-4" />
            </button>
          </div>
          <div className="lg:col-span-7">
            <ol className="flex gap-2 sm:gap-0">
              {['项目经理', '总评估师', '法定代表人'].map((role, index) => (
                <li key={role} className="flex-1 space-y-2 sm:space-y-3">
                  <div className="flex items-center gap-4 sm:pr-4" aria-hidden="true">
                    <span className="font-display text-3xl text-blue-300 leading-none">0{index + 1}</span>
                    {index < 2 && <span className="flex-1 h-px bg-blue-300/40" />}
                  </div>
                  <div className="text-sm text-blue-200">{['一级审核', '二级审核', '三级审核'][index]}</div>
                  <div className="font-display text-base sm:text-xl">{role}</div>
                </li>
              ))}
            </ol>
            <div className="mt-6 border-t border-white/20 pt-5">
              <h3 className="font-medium">评估报告与工作底稿评分</h3>
              <p className="mt-2 text-sm leading-7 text-slate-300">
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
            <blockquote className="mt-3 font-display text-lg text-[#1447A6] text-balance">
              信以立志，信以守身，信以处事，信以待人。
            </blockquote>
            <ol className="mt-4 grid sm:grid-cols-3 gap-2 border-y border-slate-300 py-3 sm:py-5">
              {[
                ['1927', '“立信”品牌肇始'],
                ['1996', '上海立信资产评估有限公司成立'],
                ['2026', '资产评估执业三十载'],
              ].map(([year, milestone]) => (
                <li key={year} className="flex items-center sm:items-start sm:flex-col gap-3 sm:gap-1">
                  <span className="font-display text-2xl tabular-nums text-[#1447A6]">{year}</span>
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
                <span className="text-xs font-medium tracking-wide text-[#1447A6]">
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
              className="group inline-flex items-center gap-1 text-[13px] font-medium text-[#071A33] hover:text-[#1447A6] whitespace-nowrap shrink-0 self-start sm:self-auto cursor-pointer transition-colors"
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
              className="group lg:col-span-7 bg-white border border-black/[0.08] hover:border-[#1447A6]/50 rounded-lg overflow-hidden text-left flex flex-col cursor-pointer shadow-[0_1px_2px_rgba(0,0,0,0.03)] transition-all duration-200 ease-out active:scale-[0.995]"
            >
              <div className="relative w-full aspect-[2.5/1] md:aspect-[3/1] lg:aspect-[2/1] overflow-hidden bg-[#071A33]">
                {leadInsight.image && (
                  <img
                    src={leadInsight.image}
                    alt={leadInsight.imageAlt ?? leadInsight.title}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                )}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#071A33]/65 via-transparent to-transparent"
                />
                <span className="absolute top-4 left-4 inline-flex items-center px-2.5 py-1 rounded text-xs font-medium bg-[#071A33]/90 text-white border border-white/[0.16]">
                  {leadInsight.category}
                </span>
              </div>

              <div className="p-4 lg:p-6 flex-1 flex flex-col justify-between gap-2 lg:gap-4 border-t-2 border-t-[#071A33] group-hover:border-t-[#1447A6] transition-colors">
                <div className="space-y-2">
                  <div className="text-xs text-neutral-500 tabular">
                    <span>{leadInsight.date}</span>
                    {' · '}
                    <span>{leadInsight.readTime}</span>
                    {' · '}
                    <span>{leadInsight.author}</span>
                  </div>
                  <h3 className="font-display text-xl lg:text-[22px] font-medium tracking-tight leading-snug text-[#071A33] group-hover:text-[#1447A6] transition-colors">
                    {leadInsight.title}
                  </h3>
                  <p className="text-[13px] leading-relaxed text-neutral-600 hidden sm:line-clamp-2">
                    {leadInsight.excerpt}
                  </p>
                </div>

                <div className="pt-3 border-t border-black/[0.06] inline-flex items-center gap-1 text-xs font-medium text-[#1447A6]">
                  阅读全文
                  <ArrowRight className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-0.5" />
                </div>
              </div>
            </button>

            {/* Right Editorial Headline Ledger */}
            <div className="lg:col-span-5 bg-white border border-black/[0.08] border-t-2 border-t-[#071A33] rounded-lg overflow-hidden shadow-[0_1px_2px_rgba(0,0,0,0.03)] flex flex-col">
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
                        <span className="text-[#1447A6] font-medium">{article.category}</span>
                        <span className="text-neutral-500">{article.date}</span>
                      </div>
                      <h3 className="font-display text-[16px] font-medium tracking-tight leading-snug text-[#071A33] group-hover:text-[#1447A6] transition-colors">
                        {article.title}
                      </h3>
                      <p className="text-xs leading-relaxed text-neutral-600 hidden lg:line-clamp-2">
                        {article.excerpt}
                      </p>
                    </div>
                    <div className="hidden lg:inline-flex items-center gap-1 text-xs font-medium text-[#071A33] group-hover:text-[#1447A6] transition-colors">
                      阅读详情
                      <ArrowRight className="w-3 h-3 transition-transform duration-150 group-hover:translate-x-0.5" />
                    </div>
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={() => navigate('insights')}
                className="px-5 py-3 border-t border-black/[0.08] bg-[#F8FAFC] hover:bg-[#EEF2F6] text-left hidden lg:flex items-center justify-between gap-2 text-xs font-medium text-[#071A33] hover:text-[#1447A6] cursor-pointer transition-colors"
              >
                <span>浏览全部立信新闻与专业研究</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="contact-title" className="bg-gradient-to-r from-[#071A33] to-[#123C70] py-8 sm:py-10 lg:py-14 text-white">
        <div className="max-w-[1280px] mx-auto px-4 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div>
            <p className="text-sm text-blue-200 mb-3">联系立信</p>
            <h2 id="contact-title" className="font-display text-2xl lg:text-[28px] text-balance">为您的重大决策，提供专业的价值判断</h2>
            <p className="mt-3 text-sm leading-6 text-slate-200">从企业并购、跨境投资到国资改革与无形资产评估，欢迎与立信团队交流项目需求。</p>
            <p className="mt-3 text-xs sm:text-sm leading-6 text-blue-200 break-keep max-[360px]:[word-spacing:-2px]">
              独立执业 · 利益冲突排查 · 商业秘密保护 · 三级审核
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0 max-[360px]:flex-col">
            <button type="button" onClick={focusExperts} className={primaryAction}>
              咨询评估专家 <ArrowRight className="size-4" />
            </button>
            <button type="button" onClick={() => navigate('contact', { section: 'offices' })} className={secondaryAction}>
              联系全国分支机构 <ArrowRight className="size-4" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
