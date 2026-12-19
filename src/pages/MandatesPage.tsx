import React, { useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import {
  CASE_BEHAVIOR_OPTIONS,
  CASE_INDUSTRY_OPTIONS,
  CASE_LIBRARY,
  CaseBehaviorId,
  CaseIndustryId,
  INSTITUTIONAL_METRICS,
  MAJOR_CLIENTS,
  OVERSEAS_COVERAGE,
  REVENUE_SERIES,
} from '../data/lixinData';
import { navigate } from '../lib/router';
import { summarizeRevenueSeries } from '../lib/revenueMetrics';
import { useHScrollFade } from '../lib/useHScrollFade';

type MandateTab = 'cases' | 'distribution' | 'revenue';

interface MandatesPageProps {
  initialTab?: string;
}

const VALID_MANDATE_TABS = new Set<MandateTab>(['cases', 'distribution', 'revenue']);

const MANDATE_TABS: { id: MandateTab; label: string }[] = [
  { id: 'cases', label: '标杆业绩案例库' },
  { id: 'distribution', label: '全球与全国分布' },
  { id: 'revenue', label: '2011至2025收入与历程' },
];

const PARTNER_REGIONS = [
  '北京', '大连', '重庆', '厦门', '武汉', '西安',
  '山西', '杭州', '宁波', '贵州', '江西', '新疆',
];

const MILESTONES = [
  { year: '1996', event: '上海立信资产评估有限公司正式成立，承袭1927年潘序伦“立信”品牌' },
  { year: '1998', event: '行业内率先建立ISO9001品质管理体系（香港品质保证局认证）' },
  { year: '2000', event: '强生集团改制评估项目拉开上海大型国企改制评估序幕' },
  { year: '2003', event: '启动财政绩效评价业务，现为上海市绩效评价行业协会副会长单位' },
  { year: '2004', event: '完成上汽集团、上海港务集团整体上市评估，属当年上海业内规模领先项目' },
  { year: '2014', event: '年业务收入突破1亿元（10,128万元），获评上海市“诚信创建单位”' },
  { year: '2016', event: '宣化工程机械收购南非帕拉博拉铜矿项目获《新财富》“海外最佳并购项目”' },
  { year: '2017', event: '完成欧盟与俄罗斯商标注册；承担财政部预算评审中心千余二级项目评审' },
  { year: '2019', event: '成为上交所首批评估专家成员单位；韦尔股份收购北京豪威获证监会通过' },
  { year: '2021', event: '年业务收入达32,177万元（突破3.2亿元），中评协全国收入第8名、总部第5名' },
  { year: '2023', event: '连续第3年名列上海国资委国有资产评估执业质量综合评价榜首' },
  { year: '2025', event: '荣膺“全国文明单位”称号，正式加入国际评估准则理事会（IVSC）' },
  { year: '2026', event: '入列上海市企业走出去专业服务联盟首批资产评估机构成员' },
];

export const MandatesPage: React.FC<MandatesPageProps> = ({ initialTab }) => {
  const [tab, setTab] = useState<MandateTab>(
    initialTab && VALID_MANDATE_TABS.has(initialTab as MandateTab)
      ? (initialTab as MandateTab)
      : 'cases',
  );
  const [behaviorFilter, setBehaviorFilter] = useState<CaseBehaviorId>('all');
  const [industryFilter, setIndustryFilter] = useState<CaseIndustryId>('all');
  const [hoveredYear, setHoveredYear] = useState<string | null>('2021');
  const behaviorTabsRef = useHScrollFade<HTMLDivElement>();
  const industryTabsRef = useHScrollFade<HTMLDivElement>();
  const revenueChartRef = useHScrollFade<HTMLDivElement>();

  useEffect(() => {
    if (initialTab && VALID_MANDATE_TABS.has(initialTab as MandateTab)) {
      setTab(initialTab as MandateTab);
    }
  }, [initialTab]);

  const maxRevenue = Math.max(...REVENUE_SERIES.map((d) => d.value));
  const chartCeiling = 35000;
  const revenueSummary = summarizeRevenueSeries(REVENUE_SERIES);
  const activePoint =
    REVENUE_SERIES.find((d) => d.year === hoveredYear) ?? REVENUE_SERIES[10];

  const filteredCases = CASE_LIBRARY.filter((item) => {
    const matchBehavior =
      behaviorFilter === 'all' || item.behaviors.includes(behaviorFilter);
    const matchIndustry =
      industryFilter === 'all' || item.industries.includes(industryFilter);
    return matchBehavior && matchIndustry;
  });

  const hasActiveFilter = behaviorFilter !== 'all' || industryFilter !== 'all';
  const resetFilters = () => {
    setBehaviorFilter('all');
    setIndustryFilter('all');
  };

  return (
    <div className="flex flex-col">
      <PageHeader
        title="公司业绩"
        subtitle="累计服务世界500强、央国企与上市公司数千宗项目，2021年营收突破3.2亿元，业务覆盖全国34省市及全球6大洲39国。"
        currentLabel="公司业绩"
        stats={[
          { label: '全国与全球', value: '34省市 / 39国' },
          { label: '2021年新高', value: '32,177万元' },
          { label: '公开标杆库', value: `${CASE_LIBRARY.length}宗代表案例` },
        ]}
        tabs={MANDATE_TABS}
        activeTab={tab}
        onTabChange={(id) => setTab(id as MandateTab)}
        tabsAriaLabel="公司业绩子栏目"
      />

      {/* Tab 1: Houlihan Lokey / Stout Style Filterable Tombstone Case Library */}
      {tab === 'cases' && (
        <div className="flex flex-col">
          {/* Top Airy Lixin-Blue Authority KPI Strip */}
          <section className="w-full bg-[#EEF3FA] border-b border-[#1447A6]/[0.12] py-10 lg:py-12">
            <div className="max-w-[1280px] mx-auto px-4">
              <div className="grid grid-cols-2 lg:grid-cols-4">
                {INSTITUTIONAL_METRICS.map((metric, idx) => (
                  <div
                    key={metric.unit}
                    className={`space-y-1.5 border-[#1447A6]/[0.16] ${
                      idx % 2 === 1 ? 'border-l pl-4 sm:pl-6' : 'pr-4 sm:pr-6'
                    } ${
                      idx >= 2 ? 'border-t pt-5 mt-5 lg:border-t-0 lg:pt-0 lg:mt-0' : ''
                    } ${
                      idx === 0
                        ? 'lg:border-l-0 lg:pl-0 lg:pr-6'
                        : idx === INSTITUTIONAL_METRICS.length - 1
                        ? 'lg:border-l lg:pl-6 lg:pr-0'
                        : 'lg:border-l lg:px-6'
                    }`}
                  >
                    <div className="font-display text-2xl lg:text-[26px] font-medium text-[#071A33] tabular leading-tight">
                      {metric.value}
                    </div>
                    <div className="text-xs font-medium text-[#1447A6]">{metric.unit}</div>
                    <p className="text-xs leading-relaxed text-neutral-600">{metric.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Filterable Tombstone Case Library */}
          <section className="w-full bg-[#F5F6F8] py-12 lg:py-16 border-b border-black/[0.08]">
            <div className="max-w-[1280px] mx-auto px-4 space-y-8">
              <div className="space-y-5 pb-6 border-b border-black/[0.1]">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-2">
                      <span className="w-5 h-[2px] bg-[#1447A6] shrink-0" aria-hidden="true" />
                      <span className="text-xs font-medium tracking-wide text-[#1447A6]">
                        业绩案例库
                      </span>
                    </div>
                    <h2 className="font-display text-2xl lg:text-[28px] font-medium tracking-tight text-[#071A33]">
                      按经济行为与行业检索标杆项目
                    </h2>
                  </div>

                  <div className="flex items-center gap-4 text-xs">
                    <span className="text-neutral-600 tabular">
                      匹配 <span className="font-medium text-[#071A33]">{filteredCases.length}</span>{' '}
                      宗公开标杆案例
                    </span>
                    {hasActiveFilter && (
                      <button
                        type="button"
                        onClick={resetFilters}
                        className="font-medium text-[#1447A6] hover:text-[#071A33] cursor-pointer transition-colors"
                      >
                        重置筛选
                      </button>
                    )}
                  </div>
                </div>

                {/* Dimension 1: Economic Behavior */}
                <div className="flex flex-col md:flex-row md:items-center gap-2.5 md:gap-6">
                  <span className="text-xs font-medium text-neutral-500 w-20 shrink-0">
                    经济行为
                  </span>
                  <div
                    role="tablist"
                    aria-label="按经济行为筛选案例"
                    ref={behaviorTabsRef}
                    className="flex flex-nowrap sm:flex-wrap items-center gap-x-5 overflow-x-auto no-scrollbar -mx-4 px-4 sm:mx-0 sm:px-0 pb-0.5"
                  >
                    {CASE_BEHAVIOR_OPTIONS.map((opt) => {
                      const active = behaviorFilter === opt.id;
                      return (
                        <button
                          key={opt.id}
                          role="tab"
                          type="button"
                          aria-selected={active}
                          onClick={() => setBehaviorFilter(opt.id)}
                          className={`relative pb-1 text-[13px] font-medium whitespace-nowrap cursor-pointer transition-colors ${
                            active ? 'text-[#071A33]' : 'text-neutral-500 hover:text-[#071A33]'
                          }`}
                        >
                          {opt.label}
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

                {/* Dimension 2: Industry Sector */}
                <div className="flex flex-col md:flex-row md:items-center gap-2.5 md:gap-6 pt-3 border-t border-black/[0.06]">
                  <span className="text-xs font-medium text-neutral-500 w-20 shrink-0">
                    所属行业
                  </span>
                  <div
                    role="tablist"
                    aria-label="按行业筛选案例"
                    ref={industryTabsRef}
                    className="flex flex-nowrap sm:flex-wrap items-center gap-x-5 overflow-x-auto no-scrollbar -mx-4 px-4 sm:mx-0 sm:px-0 pb-0.5"
                  >
                    {CASE_INDUSTRY_OPTIONS.map((opt) => {
                      const active = industryFilter === opt.id;
                      return (
                        <button
                          key={opt.id}
                          role="tab"
                          type="button"
                          aria-selected={active}
                          onClick={() => setIndustryFilter(opt.id)}
                          className={`relative pb-1 text-[13px] font-medium whitespace-nowrap cursor-pointer transition-colors ${
                            active ? 'text-[#1447A6]' : 'text-neutral-500 hover:text-[#071A33]'
                          }`}
                        >
                          {opt.label}
                          <span
                            aria-hidden="true"
                            className={`absolute inset-x-0 bottom-0 h-[2px] bg-[#071A33] transition-opacity ${
                              active ? 'opacity-100' : 'opacity-0'
                            }`}
                          />
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Tombstone Grid */}
              {filteredCases.length > 0 ? (
                <div
                  className={`grid grid-cols-1 border-t border-l border-black/[0.08] rounded-lg overflow-hidden bg-white ${
                    filteredCases.length === 1
                      ? 'md:grid-cols-1'
                      : filteredCases.length === 2 || filteredCases.length === 4
                      ? 'md:grid-cols-2'
                      : 'md:grid-cols-2 lg:grid-cols-3'
                  }`}
                >
                  {filteredCases.map((item) => (
                    <article
                      key={item.id}
                      className="group border-r border-b border-black/[0.08] p-6 lg:p-7 flex flex-col justify-between gap-5 bg-white hover:bg-[#F8FAFC] transition-colors"
                    >
                      <div className="space-y-3">
                        <div className="flex items-baseline justify-between gap-2 text-xs text-neutral-500 tabular pb-2.5 border-b border-black/[0.06]">
                          <span className="font-medium text-[#1447A6]">{item.sourceTag}</span>
                          <span>{item.year}</span>
                        </div>

                        <div className="font-display text-2xl font-medium tracking-tight text-[#071A33] tabular leading-none pt-0.5">
                          {item.metricValue}
                        </div>

                        <h3 className="font-display text-[17px] font-medium leading-snug text-[#071A33]">
                          {item.title}
                        </h3>

                        <p className="text-[13px] leading-relaxed text-neutral-600">
                          {item.description}
                        </p>
                      </div>

                      <div className="pt-4 border-t border-black/[0.06] space-y-2.5">
                        <div className="text-xs text-neutral-500 leading-snug">
                          {item.metricLabel}
                        </div>
                        <button
                          type="button"
                          onClick={() => navigate(item.targetPage, item.query)}
                          className="inline-flex items-center gap-1 text-xs font-medium text-[#071A33] group-hover:text-[#1447A6] cursor-pointer transition-colors"
                        >
                          <span>{item.actionLabel}</span>
                          <ArrowRight className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-0.5" />
                        </button>
                      </div>
                    </article>
                  ))}
                </div>
              ) : (
                <div className="border border-black/[0.08] rounded-lg bg-white p-10 text-center space-y-4">
                  <p className="text-[14px] text-neutral-600">
                    当前“经济行为 × 所属行业”组合下暂无公开摘录案例，可联系总部获取非涉密同类项目经验清单。
                  </p>
                  <div className="flex flex-wrap items-center justify-center gap-3">
                    <button
                      type="button"
                      onClick={resetFilters}
                      className="h-9 px-4 rounded-lg text-[13px] font-medium text-[#071A33] bg-[#F8FAFC] border border-black/[0.12] hover:border-[#1447A6] cursor-pointer transition-colors"
                    >
                      查看全部 {CASE_LIBRARY.length} 宗案例
                    </button>
                    <button
                      type="button"
                      onClick={() => navigate('contact', { topic: '同类行业项目经验咨询' })}
                      className="inline-flex items-center gap-1.5 h-9 px-4 rounded-lg text-[13px] font-medium text-white bg-[#071A33] hover:bg-[#1447A6] cursor-pointer transition-colors"
                    >
                      咨询定制经验
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              )}
            </div>
          </section>

          {/* Architectural Client Wall */}
          <section className="w-full bg-white py-12 lg:py-16">
            <div className="max-w-[1280px] mx-auto px-4 space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-4 border-b border-black/[0.08]">
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2">
                    <span className="w-5 h-[2px] bg-[#1447A6] shrink-0" aria-hidden="true" />
                    <span className="text-xs font-medium tracking-wide text-[#1447A6]">
                      客户覆盖
                    </span>
                  </div>
                  <h2 className="font-display text-2xl lg:text-[28px] font-medium text-[#071A33]">
                    部分代表客户（央企、世界500强与上市公司）
                  </h2>
                </div>
                <p className="text-xs text-neutral-500 max-w-md sm:text-right">
                  覆盖农林牧渔、采矿、制造、电力燃气、建筑、金融、科技信息、医药健康及社会组织全国民经济行业。
                </p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-5 border-t border-l border-black/[0.08] rounded-lg overflow-hidden">
                {MAJOR_CLIENTS.map((client) => (
                  <div
                    key={client}
                    className="border-r border-b border-black/[0.08] bg-white hover:bg-[#F8FAFC] px-4 py-4 flex items-center justify-center text-center text-[13px] font-medium text-[#071A33] transition-colors"
                  >
                    {client}
                  </div>
                ))}
              </div>
            </div>
          </section>
        </div>
      )}

      {/* Tab 2: 34 Provinces + 6 Continents / 39 Countries */}
      {tab === 'distribution' && (
        <div className="flex flex-col">
          <section className="w-full bg-white py-12 lg:py-16 border-b border-black/[0.08]">
            <div className="max-w-[1280px] mx-auto px-4 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              <div className="lg:col-span-5 space-y-5">
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2">
                    <span className="w-5 h-[2px] bg-[#1447A6] shrink-0" aria-hidden="true" />
                    <span className="text-xs font-medium tracking-wide text-[#1447A6]">
                      国内布局
                    </span>
                  </div>
                  <h2 className="font-display text-2xl font-medium text-[#071A33]">
                    覆盖34个省市自治区
                  </h2>
                  <p className="text-[14px] leading-relaxed text-neutral-600">
                    在北京、江苏、浙江、广东、广西、湖北设立分支机构，并在19个省、5个自治区及香港特别行政区拥有长期稳定合作机构。
                  </p>
                </div>

                <div className="grid grid-cols-3 sm:grid-cols-4 border-t border-l border-black/[0.08] rounded-lg overflow-hidden">
                  {PARTNER_REGIONS.map((region) => (
                    <div
                      key={region}
                      className="border-r border-b border-black/[0.08] bg-[#F8FAFC] px-3 py-3.5 text-[14px] font-medium text-[#071A33] text-center"
                    >
                      {region}
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-7 space-y-5">
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2">
                    <span className="w-5 h-[2px] bg-[#1447A6] shrink-0" aria-hidden="true" />
                    <span className="text-xs font-medium tracking-wide text-[#1447A6]">
                      全球协作
                    </span>
                  </div>
                  <h2 className="font-display text-2xl font-medium text-[#071A33]">
                    6大洲39个国家服务网络
                  </h2>
                  <p className="text-[14px] leading-relaxed text-neutral-600">
                    {OVERSEAS_COVERAGE.summary}
                  </p>
                </div>

                <div className="border-t border-black/[0.12] divide-y divide-black/[0.08]">
                  {OVERSEAS_COVERAGE.regions.map((c) => (
                    <div
                      key={c.continent}
                      className="py-4 flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-6"
                    >
                      <span className="font-display text-base font-medium text-[#1447A6] w-20 shrink-0">
                        {c.continent}
                      </span>
                      <span className="text-[14px] leading-relaxed text-neutral-700">
                        {c.countries}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          <section className="w-full bg-[#F5F6F8] py-12 lg:py-16">
            <div className="max-w-[1280px] mx-auto px-4 space-y-6">
              <div className="space-y-1.5">
                <div className="flex items-center gap-2">
                  <span className="w-5 h-[2px] bg-[#1447A6] shrink-0" aria-hidden="true" />
                  <span className="text-xs font-medium tracking-wide text-[#1447A6]">
                    跨境标杆
                  </span>
                </div>
                <h2 className="font-display text-2xl font-medium text-[#071A33]">
                  境外并购经典案例
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 border border-black/[0.08] rounded-lg overflow-hidden divide-y md:divide-y-0 md:divide-x divide-black/[0.08] bg-white">
                {OVERSEAS_COVERAGE.classicCases.map((item, idx) => (
                  <div key={item.title} className="p-6 lg:p-7 space-y-3">
                    <div className="flex items-baseline justify-between gap-2 pb-2 border-b border-black/[0.06]">
                      <span className="font-display text-2xl font-medium text-[#1447A6] tabular">
                        {item.year}
                      </span>
                      <span className="text-xs text-neutral-400 tabular">{`0${idx + 1}`}</span>
                    </div>
                    <h3 className="font-display text-lg font-medium leading-snug text-[#071A33]">
                      {item.title}
                    </h3>
                    <p className="text-[13px] leading-relaxed text-neutral-600">{item.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </div>
      )}

      {/* Tab 3: Interactive 2011-2025 Annual Revenue Growth Chart + Milestones */}
      {tab === 'revenue' && (
        <div className="flex flex-col">
          <section className="w-full bg-white py-12 lg:py-16 border-b border-black/[0.08]">
            <div className="max-w-[1280px] mx-auto px-4 space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 border-b border-black/[0.08]">
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2">
                    <span className="w-5 h-[2px] bg-[#1447A6] shrink-0" aria-hidden="true" />
                    <span className="text-xs font-medium tracking-wide text-[#1447A6]">
                      经营规模曲线
                    </span>
                  </div>
                  <h2 className="font-display text-2xl lg:text-[28px] font-medium text-[#071A33]">
                    2011至2025年度业务收入增长图（单位：万元）
                  </h2>
                  <p className="text-[13px] text-neutral-600">
                    2014年突破1亿元后连续{revenueSummary.consecutiveYearsAbove100M}年站稳亿元规模；2021年创历史新高突破3.2亿元（中评协综合评价业务收入第8名、总部第5名）。
                  </p>
                </div>

                <div className="bg-[#EEF3FA] border border-[#1447A6]/[0.18] border-l-[3px] border-l-[#1447A6] px-5 py-3 rounded-r-lg shrink-0 space-y-0.5">
                  <div className="text-xs font-medium text-[#1447A6] tabular">
                    {activePoint.year} 年度业务收入
                  </div>
                  <div className="font-display text-2xl font-medium text-[#071A33] tabular">
                    {activePoint.value.toLocaleString()} 万元
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 border border-black/[0.08] rounded-lg overflow-hidden divide-y sm:divide-y-0 sm:divide-x divide-black/[0.08] bg-[#F8FAFC]">
                <div className="px-5 py-3.5 space-y-0.5">
                  <div className="text-xs text-neutral-500">2011–2025 长期复合增速</div>
                  <div className="font-display text-xl font-medium text-[#071A33] tabular">
                    约 {revenueSummary.cagrPct.toFixed(1)}%
                  </div>
                </div>
                <div className="px-5 py-3.5 space-y-0.5">
                  <div className="text-xs text-neutral-500">2021–2025 年均业务收入</div>
                  <div className="font-display text-xl font-medium text-[#071A33] tabular">
                    {(revenueSummary.recentFiveYearAvg / 10000).toFixed(2)} 亿元
                  </div>
                </div>
                <div className="px-5 py-3.5 space-y-0.5">
                  <div className="text-xs text-neutral-500">近五年周期韧性</div>
                  <div className="font-display text-xl font-medium text-[#1447A6] tabular">
                    连续 5 年高于 2.5 亿
                  </div>
                </div>
              </div>

              <p className="md:hidden text-xs text-neutral-500">
                左右滑动查看 2011 至 2025 年全部年度收入数据，点击柱体可切换高亮。
              </p>
              <div
                ref={revenueChartRef}
                className="pt-2 overflow-x-auto no-scrollbar -mx-4 px-4 md:mx-0 md:px-0"
              >
                <div className="relative min-w-[680px] h-[280px] pt-8 pb-8 flex flex-col justify-end">
                  {[10000, 20000, 30000].map((tick) => {
                    const bottomPct = Math.round((tick / Math.max(chartCeiling, maxRevenue)) * 100);
                    return (
                      <div
                        key={tick}
                        style={{ bottom: `calc(${bottomPct}% * 0.78 + 28px)` }}
                        className="pointer-events-none absolute inset-x-0 border-t border-dashed border-black/[0.08] flex justify-end"
                      >
                        <span className="-mt-4 text-[11px] text-neutral-400 tabular bg-white pl-1">
                          {(tick / 10000).toFixed(0)}亿元
                        </span>
                      </div>
                    );
                  })}

                  <div className="relative z-10 flex items-end justify-between gap-2 h-[220px] pr-12 border-b border-black/[0.16]">
                    {REVENUE_SERIES.map((point) => {
                      const heightPct = Math.round(
                        (point.value / Math.max(chartCeiling, maxRevenue)) * 100,
                      );
                      const isPeak = point.year === revenueSummary.peakYear;
                      const isLatest = point.year === revenueSummary.latestYear;
                      const isActive = point.year === activePoint.year;
                      return (
                        <button
                          key={point.year}
                          type="button"
                          onMouseEnter={() => setHoveredYear(point.year)}
                          onFocus={() => setHoveredYear(point.year)}
                          onClick={() => setHoveredYear(point.year)}
                          aria-label={`${point.year}年业务收入${point.value}万元`}
                          className="flex-1 h-full flex flex-col items-center justify-end gap-1.5 group cursor-pointer"
                        >
                          <span
                            className={`text-[11px] leading-none tabular transition-opacity ${
                              isActive || isPeak || isLatest
                                ? 'text-[#071A33] font-medium opacity-100'
                                : 'text-neutral-500 opacity-0 group-hover:opacity-100'
                            }`}
                          >
                            {(point.value / 10000).toFixed(2)}亿
                          </span>
                          <div className="w-full flex-1 flex items-end justify-center">
                            <div
                              style={{ height: `${heightPct}%` }}
                              className={`w-full max-w-[34px] rounded-t-sm transition-colors duration-150 ${
                                isActive
                                  ? 'bg-[#1447A6]'
                                  : isPeak
                                  ? 'bg-[#071A33]'
                                  : 'bg-[#071A33]/70 group-hover:bg-[#1447A6]/85'
                              }`}
                            />
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  <div className="flex items-center justify-between gap-2 pr-12 pt-2">
                    {REVENUE_SERIES.map((point) => {
                      const isActive = point.year === activePoint.year;
                      return (
                        <div
                          key={point.year}
                          className={`flex-1 text-center text-xs tabular ${
                            isActive ? 'text-[#1447A6] font-medium' : 'text-neutral-500'
                          }`}
                        >
                          {point.year}
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              <p className="text-xs leading-relaxed text-neutral-500 pt-1">
                数据来源：上海立信资产评估有限公司官方披露及2026年画册（单位：万元）。2022–2025年受宏观周期与资本市场发行节奏调整影响呈现行业共性波动，但公司整体规模仍稳固保持在2.5亿元以上。
              </p>
            </div>
          </section>

          <section className="w-full bg-[#F5F6F8] py-12 lg:py-16">
            <div className="max-w-[1280px] mx-auto px-4 space-y-6">
              <div className="space-y-1.5">
                <div className="flex items-center gap-2">
                  <span className="w-5 h-[2px] bg-[#1447A6] shrink-0" aria-hidden="true" />
                  <span className="text-xs font-medium tracking-wide text-[#1447A6]">
                    1996至2026
                  </span>
                </div>
                <h2 className="font-display text-2xl font-medium text-[#071A33]">
                  关键发展里程碑
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 border-t border-l border-black/[0.08] rounded-lg overflow-hidden bg-white">
                {MILESTONES.map((m) => (
                  <div
                    key={m.year}
                    className="border-r border-b border-black/[0.08] p-5 flex items-baseline gap-5"
                  >
                    <span className="font-display text-xl font-medium text-[#1447A6] tabular w-12 shrink-0">
                      {m.year}
                    </span>
                    <span className="text-[14px] leading-relaxed text-neutral-800">{m.event}</span>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </div>
      )}
    </div>
  );
};
