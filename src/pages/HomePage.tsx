import React, { useState } from 'react';
import { ArrowRight, ArrowUpRight, Check, Landmark } from 'lucide-react';
import {
  ECONOMIC_BEHAVIOR_ROUTES,
  HERO_IMAGE,
  INDUSTRIAL_TECH_IMAGE,
  INSIGHT_ARTICLES,
  LANDMARK_CASES,
  MANDATES_ARCH_IMAGE,
  MINING_ENERGY_IMAGE,
  PAN_CALLIGRAPHY_IMAGE,
  PAN_PORTRAIT_IMAGE,
  PRACTICE_AREAS,
} from '../data/lixinData';
import { navigate } from '../lib/router';

const EDITORIAL_STATS = [
  {
    figure: '1996',
    label: '创立于上海',
    detail: '承袭1927年潘序伦“立信”品牌，全国首批证券期货评估机构之一',
  },
  {
    figure: '3.2亿+',
    label: '2021年营收新高',
    detail: '2014年破亿，2021年达32,177万元，全国收入第8 / 总部第5',
  },
  {
    figure: '39国',
    label: '6大洲全球服务网络',
    detail: '国内遍及34省市，2025年加入国际评估准则理事会（IVSC）',
  },
  {
    figure: '榜首',
    label: '连续3年国资质量评价',
    detail: '上海国资委执业质量评价榜首，2025年荣膺“全国文明单位”',
  },
];

const PING_CHECKPOINTS = ['股权与权属穿透核验', 'PPA及表外无形资产识别', '监管问询与司法质证'];
const GU_MODELS = ['DCF收益折现与敏感性', 'rNPV风险调整净现值', '市场可比交易倍数校验'];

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

  const featuredMandates = LANDMARK_CASES.slice(0, 3);
  const leadInsight = INSIGHT_ARTICLES[0];
  const secondaryInsights = INSIGHT_ARTICLES.slice(1, 4);

  return (
    <div className="flex flex-col">
      {/* Hero Banner */}
      <section className="relative w-full min-h-[66dvh] lg:min-h-[74dvh] flex items-center bg-[#071A33] overflow-hidden">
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
          className="absolute inset-0 bg-gradient-to-r from-[#071A33]/82 via-[#071A33]/50 to-[#071A33]/18"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#071A33]/72 to-transparent"
        />

        <div className="relative z-10 w-full max-w-[1280px] mx-auto px-4 pt-20 pb-10 lg:pt-24 lg:pb-12">
          <div className="hero-reveal max-w-3xl flex flex-col items-start gap-3">
            <div className="flex flex-col gap-1.5">
              <h1 className="font-display text-[clamp(2rem,4.4vw,3.5rem)] leading-[1.12] font-medium tracking-tight text-white [text-wrap:balance]">
                评定当下价值之实，估算未来发展之势
              </h1>
              <p className="text-sm leading-snug text-white/90 max-w-[56ch]">
                上海立信资产评估有限公司成立于1996年，承袭1927年“立信”品牌，全国首批证券期货评估资质与沪上矿业权评估资质兼备，国际评估准则理事会（IVSC）成员。
              </p>
            </div>

            <button
              type="button"
              onClick={() => navigate('contact')}
              className="inline-flex items-center gap-1.5 h-10 sm:h-9 px-4 rounded-lg text-[13px] font-medium text-[#071A33] bg-white hover:bg-neutral-100 whitespace-nowrap shrink-0 cursor-pointer transition-all duration-150 ease-out active:scale-[0.98]"
            >
              发起评估委托咨询
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </section>

      {/* Band 1: Full-Bleed Editorial Authority Stat Strip */}
      <section className="w-full bg-white border-b border-black/[0.08]">
        <div className="max-w-[1280px] mx-auto px-4 py-8 lg:py-10">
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
                <div className="font-display text-3xl lg:text-[36px] font-medium tracking-tight leading-none text-[#071A33] tabular">
                  {stat.figure}
                </div>
                <div className="text-[13px] font-medium text-[#1447A6] pt-1">{stat.label}</div>
                <p className="text-xs leading-snug text-neutral-600">{stat.detail}</p>
              </div>
            ))}
          </div>

          {/* Kroll-style Economic Behavior Quick Routing Strip */}
          <div className="mt-8 pt-6 border-t border-black/[0.08] space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-xs font-medium text-[#071A33]">
                <span className="w-4 h-[2px] bg-[#1447A6] shrink-0" aria-hidden="true" />
                <span>按经济行为快速直达</span>
              </div>
              <button
                type="button"
                onClick={() => navigate('about', { tab: 'team' })}
                className="inline-flex items-center gap-1 text-xs font-medium text-[#1447A6] hover:text-[#071A33] whitespace-nowrap cursor-pointer transition-colors"
              >
                按专业线查找签字专家
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 border-t border-l border-black/[0.08] rounded-lg overflow-hidden bg-[#F8FAFC]">
              {ECONOMIC_BEHAVIOR_ROUTES.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => navigate(item.targetPage, item.query)}
                  className="group border-r border-b border-black/[0.08] p-3.5 text-left flex flex-col justify-between gap-2 bg-[#F8FAFC] hover:bg-white cursor-pointer transition-colors duration-150"
                >
                  <div className="space-y-0.5">
                    <div className="text-[13px] font-medium text-[#071A33] group-hover:text-[#1447A6] leading-snug transition-colors">
                      {item.label}
                    </div>
                    <div className="text-xs text-neutral-500 leading-snug">{item.basis}</div>
                  </div>
                  <div className="inline-flex items-center gap-1 text-xs font-medium text-[#1447A6]">
                    <span>进入</span>
                    <ArrowRight className="w-3 h-3 transition-transform duration-150 group-hover:translate-x-0.5" />
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Band 2: Architectural "评 · 估" Methodology Split (Big-Four Flush Planes) */}
      <section className="w-full bg-[#F5F6F8] py-12 lg:py-14">
        <div className="max-w-[1280px] mx-auto px-4 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-4 border-b border-black/[0.08]">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="w-5 h-[2px] bg-[#1447A6] shrink-0" aria-hidden="true" />
                <span className="text-xs font-medium tracking-wide text-[#1447A6]">
                  核心方法论
                </span>
              </div>
              <h2 className="font-display text-2xl lg:text-[28px] font-medium tracking-tight leading-tight text-[#071A33]">
                以“评”夯实底数，以“估”量化未来
              </h2>
            </div>

            <button
              type="button"
              onClick={() => navigate('about')}
              className="group inline-flex items-center gap-1 text-[13px] font-medium text-[#071A33] hover:text-[#1447A6] whitespace-nowrap shrink-0 self-start sm:self-auto cursor-pointer transition-colors"
            >
              走进立信
              <ArrowUpRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 border border-black/[0.08] bg-white rounded-lg overflow-hidden shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
            {/* Left Archival Heritage Spread (Option 2: Dr. Xulun Pan Portrait & Calligraphy) */}
            <div className="lg:col-span-6 relative min-h-[360px] lg:min-h-[396px] bg-[linear-gradient(155deg,#FAFBFD_0%,#F1F4F8_100%)] p-6 lg:p-7 flex flex-col justify-between gap-5 overflow-hidden">
              <div className="flex items-center justify-between gap-3 pb-3 border-b border-black/[0.08]">
                <div className="flex items-center gap-2 text-xs font-medium text-[#1447A6]">
                  <span className="w-4 h-[1.5px] bg-[#1447A6]" aria-hidden="true" />
                  <span>品牌渊源 · 1927</span>
                </div>
                <span className="text-xs text-neutral-500">上海立信</span>
              </div>

              <div className="flex-1 flex flex-col sm:flex-row items-center sm:items-stretch justify-between gap-6 min-h-0">
                <div className="flex flex-col items-center sm:items-start justify-center shrink-0 gap-2.5">
                  <div className="w-[132px] sm:w-[138px] lg:w-[148px] aspect-[212/278] overflow-hidden border border-black/[0.12] bg-white p-1.5 shadow-[0_1px_2px_rgba(0,0,0,0.04)]">
                    <img
                      src={PAN_PORTRAIT_IMAGE}
                      alt="潘序伦博士肖像（1893-1985），中国现代会计之父"
                      className="w-full h-full object-cover object-top grayscale contrast-[1.04]"
                    />
                  </div>
                  <div className="text-center sm:text-left space-y-0.5">
                    <div className="font-display text-[13px] font-medium text-[#071A33] leading-tight tabular">
                      潘序伦（1893-1985）
                    </div>
                    <div className="text-xs text-neutral-500 leading-tight">
                      中国现代会计之父
                    </div>
                  </div>
                </div>

                <div className="flex-1 flex items-center justify-center min-w-0 sm:border-l sm:border-black/[0.08] sm:pl-6">
                  <img
                    src={PAN_CALLIGRAPHY_IMAGE}
                    alt="潘序伦博士1983年题词：信以立志，信以守身，信以处事，信以待人，毋忘立信，当必有成"
                    className="max-h-[208px] sm:max-h-[222px] lg:max-h-[238px] w-auto max-w-full object-contain mix-blend-multiply select-none"
                  />
                </div>
              </div>

              <div className="pt-3.5 border-t border-black/[0.08] space-y-1">
                <div className="flex items-center gap-2 text-xs font-medium text-[#1447A6]">
                  <span className="w-3.5 h-[1px] bg-[#1447A6]" aria-hidden="true" />
                  <span>独立 · 客观 · 公正</span>
                </div>
                <p className="font-display text-[15px] lg:text-[16px] font-medium leading-snug text-[#071A33]">
                  弘扬潘序伦博士“立信”精神，以经得起资本市场与司法质证的专业报告锚定公允价值
                </p>
              </div>
            </div>

            {/* Right Balanced Twin Planes: 评 / 估 */}
            <div className="lg:col-span-6 flex flex-col divide-y divide-black/[0.08] bg-white">
              {/* Top Plane: 评 (Pure White + Deep Marine Left Anchor) */}
              <div className="flex-1 bg-white p-6 lg:p-7 flex flex-col justify-between gap-4 border-l-[3px] border-l-[#071A33]">
                <div className="space-y-2">
                  <div className="flex items-baseline justify-between gap-3 border-b border-black/[0.08] pb-2.5">
                    <div className="flex items-baseline gap-2.5">
                      <span className="font-display text-2xl font-medium text-[#071A33]">评</span>
                      <span className="text-[13px] font-medium text-[#071A33]">
                        基准日现值鉴证
                      </span>
                    </div>
                    <span className="text-xs font-medium text-[#071A33] bg-[#071A33]/[0.06] px-2 py-0.5 rounded">
                      存量核实
                    </span>
                  </div>
                  <p className="text-[13px] leading-relaxed text-neutral-600">
                    穿透核查股权架构、实物资产、土地矿权、数据确权及表外无形资产，夯实估值基准日客观底数，经受证券监管与司法质证检验。
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {PING_CHECKPOINTS.map((item) => (
                    <div
                      key={item}
                      className="flex items-start gap-1.5 text-xs leading-snug text-[#071A33]"
                    >
                      <Check className="w-3.5 h-3.5 text-[#071A33] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bottom Plane: 估 (Soft Mist Tint + Cobalt Left Anchor) */}
              <div className="flex-1 bg-[#F8FAFC] p-6 lg:p-7 flex flex-col justify-between gap-4 border-l-[3px] border-l-[#1447A6]">
                <div className="space-y-2">
                  <div className="flex items-baseline justify-between gap-3 border-b border-black/[0.08] pb-2.5">
                    <div className="flex items-baseline gap-2.5">
                      <span className="font-display text-2xl font-medium text-[#1447A6]">估</span>
                      <span className="text-[13px] font-medium text-[#071A33]">
                        未来价值预测
                      </span>
                    </div>
                    <span className="text-xs font-medium text-[#1447A6] bg-[#1447A6]/[0.08] px-2 py-0.5 rounded">
                      增量推演
                    </span>
                  </div>
                  <p className="text-[13px] leading-relaxed text-neutral-600">
                    运用DCF现金流折现、市场可比倍数、风险调整净现值（rNPV）及实物期权模型，量化产业周期、国别风险与成长溢价。
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {GU_MODELS.map((item) => (
                    <div
                      key={item}
                      className="flex items-start gap-1.5 text-xs leading-snug text-[#071A33]"
                    >
                      <Check className="w-3.5 h-3.5 text-[#1447A6] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Band 3: Big-Four Style Practice Architecture (2 Flagship Media Cards + 4-Col Rule Matrix) */}
      <section className="w-full bg-white border-y border-black/[0.08] py-12 lg:py-14">
        <div className="max-w-[1280px] mx-auto px-4 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-4 border-b border-black/[0.08]">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="w-5 h-[2px] bg-[#1447A6] shrink-0" aria-hidden="true" />
                <span className="text-xs font-medium tracking-wide text-[#1447A6]">
                  服务领域
                </span>
              </div>
              <h2 className="font-display text-2xl lg:text-[28px] font-medium tracking-tight leading-tight text-[#071A33]">
                覆盖资本运作与实体产业的全谱系估值服务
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

          {/* Top Tier: 2 Flagship Full-Bleed Architectural Cards (No Gray Outer Tray) */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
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
                tag: '上海唯一矿业权资质',
                scopeNote: '出让收益 · 资源储量估值 · 涉矿司法鉴定',
              },
            ].map(({ practice, img, alt, tag, scopeNote }) => (
              <button
                key={practice.id}
                type="button"
                onClick={() => navigate('practices', { id: practice.id })}
                className="group bg-white border border-black/[0.08] hover:border-[#1447A6]/50 rounded-lg overflow-hidden text-left flex flex-col cursor-pointer shadow-[0_1px_2px_rgba(0,0,0,0.03)] transition-all duration-200 ease-out active:scale-[0.995]"
              >
                <div className="relative w-full aspect-[16/9] overflow-hidden bg-[#071A33]">
                  <img
                    src={img}
                    alt={alt}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#071A33]/72 via-[#071A33]/12 to-transparent"
                  />
                  <div className="absolute inset-x-0 bottom-0 px-4 sm:px-5 pb-3.5 sm:pb-4 flex flex-col items-start sm:flex-row sm:items-center sm:justify-between gap-1.5">
                    <span className="inline-flex items-center px-2.5 py-1 rounded text-xs font-medium bg-[#071A33]/90 text-white border border-white/[0.18]">
                      {tag}
                    </span>
                    <span className="text-xs font-medium text-white/90 leading-snug">{scopeNote}</span>
                  </div>
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between gap-4 border-t-2 border-t-[#071A33] group-hover:border-t-[#1447A6] transition-colors">
                  <div className="space-y-2">
                    <div className="text-xs font-medium tracking-wide text-[#1447A6]">
                      {practice.categoryLabel}
                    </div>
                    <h3 className="font-display text-xl font-medium tracking-tight leading-snug text-[#071A33] group-hover:text-[#1447A6] transition-colors">
                      {practice.title}
                    </h3>
                    <p className="text-[13px] leading-relaxed text-neutral-600 line-clamp-2">
                      {practice.summary}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-black/[0.06] flex items-center justify-between gap-3">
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
                  className={`group relative p-5 text-left flex flex-col justify-between gap-4 bg-white hover:bg-[#F8FAFC] cursor-pointer transition-colors duration-150 border-black/[0.08] before:content-[''] before:absolute before:inset-x-0 before:top-0 before:h-[2px] before:bg-transparent hover:before:bg-[#1447A6] before:transition-colors ${
                    idx > 0 ? 'border-t' : ''
                  } ${idx % 2 === 1 ? 'sm:border-l' : ''} ${
                    idx === 1 ? 'sm:border-t-0' : ''
                  } ${
                    idx === 0 ? 'lg:border-l-0' : 'lg:border-l lg:border-t-0'
                  }`}
                >
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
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
                      <p className="text-xs leading-relaxed text-neutral-600 line-clamp-2">
                        {practice.summary}
                      </p>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-black/[0.06] flex items-center justify-between gap-2">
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

      {/* Band 4: Deep Marine Benchmark Mandates Band (Clean Hairline Rows) */}
      <section className="relative w-full bg-[#071A33] text-white overflow-hidden py-14 lg:py-16">
        <img
          src={MANDATES_ARCH_IMAGE}
          alt="金融中心蓝色时刻现代玻璃幕墙建筑群"
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover object-center opacity-22"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#071A33]/96 via-[#071A33]/90 to-[#071A33]/80"
        />

        <div className="relative z-10 max-w-[1280px] mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Authority Statement */}
            <div className="lg:col-span-5 space-y-5 lg:pt-1">
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <span className="w-5 h-[2px] bg-sky-400 shrink-0" aria-hidden="true" />
                  <span className="text-xs font-medium tracking-wide text-sky-300">
                    代表业绩与全国布局
                  </span>
                </div>
                <h2 className="font-display text-2xl lg:text-[28px] font-medium tracking-tight leading-tight text-white">
                  三十年重大资本运作、央地预算评审与全球跨境沉淀
                </h2>
                <p className="text-[13px] leading-relaxed text-slate-300">
                  依托上海总部、北京央企事业部、四大区域分公司、江苏办事处、宁波立信及三大专业子公司，形成覆盖全国34个省市与全球6大洲39个国家的执业协同网络。
                </p>
              </div>

              <div className="flex flex-wrap gap-2.5">
                <button
                  type="button"
                  onClick={() => navigate('mandates')}
                  className="inline-flex items-center gap-1.5 h-10 sm:h-9 px-4 rounded-lg text-[13px] font-medium text-[#071A33] bg-white hover:bg-neutral-100 whitespace-nowrap shrink-0 cursor-pointer transition-all duration-150 ease-out active:scale-[0.98]"
                >
                  查看公司业绩
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => navigate('members')}
                  className="inline-flex items-center gap-1.5 h-10 sm:h-9 px-4 rounded-lg text-[13px] font-medium text-white bg-white/[0.08] border border-white/[0.18] hover:bg-white/[0.16] whitespace-nowrap shrink-0 cursor-pointer transition-all duration-150 ease-out active:scale-[0.98]"
                >
                  立信成员网络
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Right Clean Hairline Editorial Ledger */}
            <div className="lg:col-span-7 border-t border-white/[0.2] divide-y divide-white/[0.14]">
              {featuredMandates.map((item) => (
                <button
                  key={item.title}
                  type="button"
                  onClick={() => navigate('mandates')}
                  className="group w-full py-5 px-0 sm:px-2 sm:-mx-2 rounded hover:bg-white/[0.06] text-left flex flex-col sm:flex-row sm:items-start gap-4 cursor-pointer transition-colors duration-150"
                >
                  <div className="sm:w-[116px] shrink-0 space-y-0.5">
                    <div className="font-display text-2xl font-medium text-sky-300 tabular leading-none">
                      {item.year}
                    </div>
                    <div className="text-xs font-medium text-slate-300 pt-1">
                      {item.metricValue}
                    </div>
                  </div>
                  <div className="flex-1 min-w-0 space-y-1">
                    <div className="text-xs font-medium text-sky-200/90">{item.category}</div>
                    <h3 className="font-display text-[17px] font-medium tracking-tight leading-snug text-white group-hover:text-sky-200 transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-xs leading-relaxed text-slate-300 line-clamp-2">
                      {item.metricLabel}
                    </p>
                  </div>
                  <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-white group-hover:translate-x-1 shrink-0 mt-1 transition-all hidden sm:block" />
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Band 5: Big-Four Editorial Insights & News Spread */}
      <section className="w-full bg-[#F5F6F8] py-12 lg:py-14">
        <div className="max-w-[1280px] mx-auto px-4 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-4 border-b border-black/[0.08]">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="w-5 h-[2px] bg-[#1447A6] shrink-0" aria-hidden="true" />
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
              <div className="relative w-full aspect-[16/9] lg:aspect-[16/10] overflow-hidden bg-[#071A33]">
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

              <div className="p-6 flex-1 flex flex-col justify-between gap-4 border-t-2 border-t-[#071A33] group-hover:border-t-[#1447A6] transition-colors">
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
                  <p className="text-[13px] leading-relaxed text-neutral-600 line-clamp-2">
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
              <div className="px-5 py-3.5 border-b border-black/[0.08] flex items-center justify-between gap-2 bg-[#F8FAFC]">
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
                    className="group flex-1 p-5 text-left flex flex-col justify-between gap-2.5 hover:bg-[#F8FAFC] cursor-pointer transition-colors duration-150"
                  >
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between gap-2 text-xs tabular">
                        <span className="text-[#1447A6] font-medium">{article.category}</span>
                        <span className="text-neutral-500">{article.date}</span>
                      </div>
                      <h3 className="font-display text-[16px] font-medium tracking-tight leading-snug text-[#071A33] group-hover:text-[#1447A6] transition-colors">
                        {article.title}
                      </h3>
                      <p className="text-xs leading-relaxed text-neutral-600 line-clamp-2">
                        {article.excerpt}
                      </p>
                    </div>
                    <div className="inline-flex items-center gap-1 text-xs font-medium text-[#071A33] group-hover:text-[#1447A6] transition-colors">
                      阅读详情
                      <ArrowRight className="w-3 h-3 transition-transform duration-150 group-hover:translate-x-0.5" />
                    </div>
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={() => navigate('insights')}
                className="px-5 py-3 border-t border-black/[0.08] bg-[#F8FAFC] hover:bg-[#EEF2F6] text-left flex items-center justify-between gap-2 text-xs font-medium text-[#071A33] hover:text-[#1447A6] cursor-pointer transition-colors"
              >
                <span>浏览全部立信新闻与专业研究</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
