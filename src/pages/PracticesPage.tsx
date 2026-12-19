import React, { useEffect, useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import {
  DATA_ASSET_STEPS,
  FINANCIAL_REPORTING_CASES,
  MANDATES_ARCH_IMAGE,
  OVERSEAS_COVERAGE,
  PRACTICE_AREAS,
  PRACTICE_TO_SPECIALTY,
} from '../data/lixinData';
import { navigate } from '../lib/router';
import { useHScrollFade } from '../lib/useHScrollFade';

interface PracticesPageProps {
  initialId?: string;
  initialSection?: string;
}

export const PracticesPage: React.FC<PracticesPageProps> = ({ initialId, initialSection }) => {
  const [selectedId, setSelectedId] = useState<string>(
    initialId && PRACTICE_AREAS.some((p) => p.id === initialId)
      ? initialId
      : PRACTICE_AREAS[0].id,
  );
  const [imgFailed, setImgFailed] = useState(false);
  const practiceTabsRef = useHScrollFade<HTMLDivElement>();

  useEffect(() => {
    if (initialId && PRACTICE_AREAS.some((p) => p.id === initialId)) {
      setSelectedId(initialId);
      setImgFailed(false);
    }
  }, [initialId]);

  useEffect(() => {
    if (!initialSection) return;
    const timer = window.setTimeout(() => {
      const target = document.getElementById(initialSection);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 80);
    return () => window.clearTimeout(timer);
  }, [initialSection, selectedId]);

  const current = PRACTICE_AREAS.find((p) => p.id === selectedId) ?? PRACTICE_AREAS[0];
  const currentIdx = PRACTICE_AREAS.findIndex((p) => p.id === current.id);
  const otherPractices = PRACTICE_AREAS.filter((p) => p.id !== current.id);

  return (
    <div className="flex flex-col">
      <PageHeader
        title="服务领域"
        subtitle="覆盖企业价值、以财报为目的评估、跨境并购、房地产与土地、矿业权、数据资产及知识产权、财政绩效评价与企业资信评级全谱系业务。"
        currentLabel="服务领域"
        stats={[
          { label: '核心业务线', value: '6大领域' },
          { label: '特色机构', value: '知识产权 / 数据数商' },
          { label: '国际准则', value: 'IVSC成员' },
        ]}
      />

      {/* Mobile Horizontal Swipeable Practice Index */}
      <div className="lg:hidden w-full bg-[#F8FAFC] border-b border-black/[0.08]">
        <div
          role="tablist"
          aria-label="选择服务领域"
          ref={practiceTabsRef}
          className="max-w-[1280px] mx-auto px-4 flex items-center gap-5 overflow-x-auto no-scrollbar"
        >
          {PRACTICE_AREAS.map((area, idx) => {
            const active = area.id === current.id;
            return (
              <button
                key={area.id}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => {
                  setSelectedId(area.id);
                  setImgFailed(false);
                }}
                className={`relative py-3.5 text-[13px] font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                  active ? 'text-[#071A33]' : 'text-neutral-500'
                }`}
              >
                <span className="tabular text-[#1447A6] mr-1">{`0${idx + 1}`}</span>
                {area.categoryLabel}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 bottom-0 h-[2px] bg-[#1447A6] transition-opacity ${
                    active ? 'opacity-100' : 'opacity-0'
                  }`}
                />
              </button>
            );
          })}
        </div>
      </div>

      {/* Primary Practice Workspace */}
      <section className="w-full bg-white py-8 lg:py-14 border-b border-black/[0.08]">
        <div className="max-w-[1280px] mx-auto px-4 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Sticky Chapter Index (Desktop) */}
          <aside className="hidden lg:block lg:col-span-4 lg:sticky lg:top-[84px]">
            <div className="pb-3 border-b border-black/[0.12] flex items-center justify-between">
              <span className="text-xs font-medium tracking-wide text-[#071A33]">
                全部专业服务板块
              </span>
              <span className="text-xs text-neutral-500 tabular">01 至 06</span>
            </div>
            <div className="divide-y divide-black/[0.08]">
              {PRACTICE_AREAS.map((area, idx) => {
                const active = area.id === current.id;
                return (
                  <button
                    key={area.id}
                    type="button"
                    onClick={() => {
                      setSelectedId(area.id);
                      setImgFailed(false);
                    }}
                    className={`group w-full py-4 px-3 -mx-3 flex items-start justify-between gap-3 text-left cursor-pointer transition-colors duration-150 ${
                      active ? 'bg-[#F8FAFC]' : 'hover:bg-[#F8FAFC]/70'
                    }`}
                  >
                    <div className="flex items-start gap-3 min-w-0">
                      <span
                        className={`text-xs font-medium tabular pt-0.5 shrink-0 ${
                          active ? 'text-[#1447A6]' : 'text-neutral-400 group-hover:text-neutral-600'
                        }`}
                      >
                        {`0${idx + 1}`}
                      </span>
                      <div className="space-y-0.5 min-w-0">
                        <div
                          className={`text-xs font-medium ${
                            active ? 'text-[#1447A6]' : 'text-neutral-500'
                          }`}
                        >
                          {area.categoryLabel}
                        </div>
                        <div
                          className={`font-display text-[15px] font-medium leading-snug ${
                            active
                              ? 'text-[#071A33]'
                              : 'text-neutral-700 group-hover:text-[#071A33]'
                          }`}
                        >
                          {area.title}
                        </div>
                      </div>
                    </div>
                    <ArrowRight
                      className={`w-4 h-4 shrink-0 mt-1 transition-all duration-150 ${
                        active
                          ? 'text-[#1447A6] translate-x-0'
                          : 'text-neutral-300 group-hover:text-[#071A33] group-hover:translate-x-0.5'
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          </aside>

          {/* Right Editorial Practice Dossier */}
          <div className="lg:col-span-8 space-y-8">
            {/* Hero Visual Banner (Real Photo or Deep Marine Typographic Banner) */}
            {current.image && !imgFailed ? (
              <div className="relative aspect-[16/10] sm:aspect-[16/8] w-full rounded-lg overflow-hidden border border-black/[0.08] bg-[#071A33]">
                <img
                  src={current.image}
                  alt={current.imageAlt ?? current.title}
                  referrerPolicy="no-referrer"
                  onError={() => setImgFailed(true)}
                  className="absolute inset-0 w-full h-full object-cover"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#071A33]/78 via-[#071A33]/20 to-transparent"
                />
                <div className="absolute inset-x-0 bottom-0 p-4 sm:p-6 lg:p-7 text-white space-y-1">
                  <div className="text-xs font-medium text-sky-300 tabular">
                    {`0${currentIdx + 1}`} · {current.categoryLabel}
                  </div>
                  <h2 className="font-display text-xl sm:text-2xl lg:text-[28px] font-medium tracking-tight leading-tight text-white">
                    {current.title}
                  </h2>
                </div>
              </div>
            ) : (
              <div className="relative aspect-[16/9] sm:aspect-[16/7] w-full rounded-lg overflow-hidden border border-black/[0.08] bg-[#071A33] flex items-end p-4 sm:p-6 lg:p-8">
                <img
                  src={MANDATES_ARCH_IMAGE}
                  alt=""
                  aria-hidden="true"
                  className="absolute inset-0 w-full h-full object-cover opacity-26"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-r from-[#071A33]/94 via-[#071A33]/82 to-[#071A33]/65"
                />
                <div className="relative z-10 space-y-1.5 max-w-2xl">
                  <div className="text-xs font-medium text-sky-300 tabular">
                    {`0${currentIdx + 1}`} · {current.categoryLabel}
                  </div>
                  <h2 className="font-display text-xl sm:text-2xl lg:text-[28px] font-medium tracking-tight leading-tight text-white">
                    {current.title}
                  </h2>
                </div>
              </div>
            )}

            {/* Executive Summary */}
            <p className="text-[15px] leading-[1.8] text-neutral-700 border-b border-black/[0.08] pb-6">
              {current.summary}
            </p>

            {/* Deliverables Hairline Ledger */}
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <span className="w-4 h-[2px] bg-[#1447A6] shrink-0" aria-hidden="true" />
                <h3 className="text-sm font-medium text-[#071A33]">核心服务内容与交付范围</h3>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 border-t border-l border-black/[0.08] rounded-lg overflow-hidden">
                {current.deliverables.map((item) => (
                  <div
                    key={item}
                    className="border-r border-b border-black/[0.08] bg-[#F8FAFC] p-4 flex items-start gap-2.5 text-[13px] leading-relaxed text-neutral-800"
                  >
                    <Check className="w-4 h-4 text-[#1447A6] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Domain-Specific Verified PDF Modules */}
            {current.id === 'enterprise-valuation' && (
              <div id="financial-reporting" className="space-y-3 scroll-mt-24">
                <div className="flex items-center gap-2">
                  <span className="w-4 h-[2px] bg-[#1447A6] shrink-0" aria-hidden="true" />
                  <h3 className="text-sm font-medium text-[#071A33]">以财报为目的评估典型案例</h3>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 border-t border-l border-black/[0.08] rounded-lg overflow-hidden bg-white">
                  {FINANCIAL_REPORTING_CASES.map((c) => (
                    <div
                      key={c.category}
                      className="border-r border-b border-black/[0.08] p-5 space-y-2 hover:bg-[#F8FAFC] transition-colors"
                    >
                      <div className="flex items-baseline justify-between gap-2 text-xs">
                        <span className="font-medium text-[#1447A6]">{c.category}</span>
                        <span className="font-medium text-[#071A33] tabular">{c.metric}</span>
                      </div>
                      <h4 className="font-display text-[16px] font-medium leading-snug text-[#071A33]">
                        {c.headline}
                      </h4>
                      <p className="text-xs leading-relaxed text-neutral-600">{c.detail}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {current.id === 'outbound-valuation' && (
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <span className="w-4 h-[2px] bg-[#1447A6] shrink-0" aria-hidden="true" />
                  <h3 className="text-sm font-medium text-[#071A33]">
                    境外并购经典案例（6大洲39国服务网络）
                  </h3>
                </div>
                <div className="border-t border-black/[0.1] divide-y divide-black/[0.08]">
                  {OVERSEAS_COVERAGE.classicCases.map((c) => (
                    <div key={c.title} className="py-4 flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-6">
                      <span className="font-display text-lg font-medium text-[#1447A6] tabular w-16 shrink-0">
                        {c.year}
                      </span>
                      <div className="space-y-1">
                        <h4 className="font-display text-[16px] font-medium text-[#071A33]">
                          {c.title}
                        </h4>
                        <p className="text-[13px] leading-relaxed text-neutral-600">{c.detail}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {current.id === 'data-intangible' && (
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="w-4 h-[2px] bg-[#1447A6] shrink-0" aria-hidden="true" />
                    <h3 className="text-sm font-medium text-[#071A33]">
                      数据资产化六步一站式服务体系
                    </h3>
                  </div>
                  <span className="text-xs text-[#1447A6]">
                    浦江知识产权国际论坛首席支持单位 · 上海数交所会员
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 border-t border-l border-black/[0.08] rounded-lg overflow-hidden bg-white">
                  {DATA_ASSET_STEPS.map((s) => (
                    <div key={s.step} className="border-r border-b border-black/[0.08] p-4 space-y-1.5">
                      <div className="flex items-baseline gap-2">
                        <span className="font-display text-lg font-medium text-[#1447A6] tabular">
                          {s.step}
                        </span>
                        <span className="text-[14px] font-medium text-[#071A33]">{s.title}</span>
                      </div>
                      <p className="text-xs leading-relaxed text-neutral-600">{s.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Regulatory Basis & Clients + CTA */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 border-t border-black/[0.08] pt-6">
              <div className="space-y-1">
                <div className="text-xs font-medium text-neutral-500">执业依据与规范</div>
                <div className="text-[13px] leading-relaxed text-[#071A33]">
                  {current.regulatoryBasis}
                </div>
              </div>
              <div className="space-y-1">
                <div className="text-xs font-medium text-neutral-500">典型服务对象</div>
                <div className="text-[13px] leading-relaxed text-[#071A33]">
                  {current.typicalClients}
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-black/[0.08] pt-5">
              <span className="text-xs text-neutral-500">
                可协同跨领域技术专家与海外成员机构开展综合估值论证
              </span>
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
                <button
                  type="button"
                  onClick={() =>
                    navigate('about', {
                      tab: 'team',
                      specialty: PRACTICE_TO_SPECIALTY[current.id] ?? 'all',
                    })
                  }
                  className="inline-flex items-center justify-center gap-1.5 h-10 sm:h-9 px-3.5 rounded-lg text-[13px] font-medium text-[#071A33] bg-[#F8FAFC] border border-black/[0.12] hover:border-[#1447A6] hover:text-[#1447A6] whitespace-nowrap cursor-pointer transition-colors duration-150"
                >
                  查看该领域专家团队
                </button>
                <button
                  type="button"
                  onClick={() => navigate('contact', { topic: current.title })}
                  className="inline-flex items-center justify-center gap-1.5 h-10 sm:h-9 px-4 rounded-lg text-[13px] font-medium text-white bg-[#071A33] hover:bg-[#1447A6] whitespace-nowrap cursor-pointer transition-colors duration-150"
                >
                  发起该领域业务委托
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Secondary Cross-Practice Exploration Grid */}
      <section className="w-full bg-[#F5F6F8] py-12 lg:py-14">
        <div className="max-w-[1280px] mx-auto px-4 space-y-5">
          <div className="space-y-1">
            <span className="text-xs font-medium text-[#1447A6]">跨领域协同</span>
            <h2 className="font-display text-xl lg:text-2xl font-medium text-[#071A33]">
              探索其他专业服务领域
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 border-t border-l border-black/[0.08] rounded-lg overflow-hidden bg-white">
            {otherPractices.map((area) => (
              <button
                key={area.id}
                type="button"
                onClick={() => {
                  setSelectedId(area.id);
                  setImgFailed(false);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="group border-r border-b border-black/[0.08] p-5 text-left flex flex-col justify-between gap-4 hover:bg-[#F8FAFC] cursor-pointer transition-colors"
              >
                <div className="space-y-1.5">
                  <div className="text-xs font-medium text-[#1447A6]">{area.categoryLabel}</div>
                  <div className="font-display text-[15px] font-medium leading-snug text-[#071A33] group-hover:text-[#1447A6] transition-colors">
                    {area.title}
                  </div>
                </div>
                <ArrowRight className="w-3.5 h-3.5 text-neutral-400 group-hover:text-[#1447A6] group-hover:translate-x-0.5 transition-all" />
              </button>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
