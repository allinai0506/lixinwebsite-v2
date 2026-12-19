import React, { useEffect, useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import {
  BOARD_PROFILES,
  CHAIRMAN_PROFILE,
  CREDENTIALS_AND_HONORS,
  DEPARTMENT_HEADS,
  EDITORIAL_STUDY_IMAGE,
  EXPERT_TEAM,
  GOVERNANCE_STRUCTURE,
  HONOR_TIMELINE,
  INDUSTRY_CONTRIBUTIONS,
  METHODOLOGY_SCENARIOS,
  PAN_CALLIGRAPHY_IMAGE,
  PAN_PORTRAIT_IMAGE,
  QUALITY_CONTROL_PILLARS,
  REGIONAL_LEADERS,
  TALENT_STRUCTURE,
  TEAM_ALL_GROUP_IMAGE,
  TEAM_BOARD_GROUP_IMAGE,
  TEAM_SPECIALTY_MAP,
  TEAM_SPECIALTY_OPTIONS,
  TeamSpecialtyId,
} from '../data/lixinData';
import { navigate } from '../lib/router';
import { useHScrollFade } from '../lib/useHScrollFade';

type AboutTab = 'profile' | 'credentials' | 'governance' | 'team';

interface AboutPageProps {
  initialTab?: string;
  initialScenario?: string;
  initialSpecialty?: string;
}

const ABOUT_TABS: { id: AboutTab; label: string }[] = [
  { id: 'profile', label: '立信简介' },
  { id: 'credentials', label: '资质荣誉与贡献' },
  { id: 'governance', label: '组织架构与质控' },
  { id: 'team', label: '公司团队' },
];

const HERITAGE_MILESTONES = [
  { figure: '1927', label: '品牌创立', detail: '潘序伦博士于上海创立“立信”品牌' },
  { figure: '1996', label: '机构设立', detail: '上海立信资产评估有限公司正式成立' },
  { figure: '1998', label: 'ISO体系', detail: '业内率先通过香港品质保证局ISO9001认证' },
  { figure: '2025', label: '国际与文明', detail: '加入IVSC理事会并获评全国文明单位' },
];

const VALID_TABS = new Set<AboutTab>(['profile', 'credentials', 'governance', 'team']);
const VALID_SPECIALTIES = new Set<TeamSpecialtyId>(
  TEAM_SPECIALTY_OPTIONS.map((item) => item.id),
);

export const AboutPage: React.FC<AboutPageProps> = ({
  initialTab,
  initialScenario,
  initialSpecialty,
}) => {
  const [tab, setTab] = useState<AboutTab>(
    initialTab && VALID_TABS.has(initialTab as AboutTab)
      ? (initialTab as AboutTab)
      : 'profile',
  );
  const [scenarioId, setScenarioId] = useState(
    initialScenario && METHODOLOGY_SCENARIOS.some((s) => s.id === initialScenario)
      ? initialScenario
      : METHODOLOGY_SCENARIOS[0].id,
  );
  const [specialty, setSpecialty] = useState<TeamSpecialtyId>(
    initialSpecialty && VALID_SPECIALTIES.has(initialSpecialty as TeamSpecialtyId)
      ? (initialSpecialty as TeamSpecialtyId)
      : 'all',
  );
  const scenarioTabsRef = useHScrollFade<HTMLDivElement>();
  const specialtyTabsRef = useHScrollFade<HTMLDivElement>();

  useEffect(() => {
    if (initialTab && VALID_TABS.has(initialTab as AboutTab)) {
      setTab(initialTab as AboutTab);
    }
  }, [initialTab]);

  useEffect(() => {
    if (initialScenario && METHODOLOGY_SCENARIOS.some((s) => s.id === initialScenario)) {
      setScenarioId(initialScenario);
    }
  }, [initialScenario]);

  useEffect(() => {
    if (initialSpecialty && VALID_SPECIALTIES.has(initialSpecialty as TeamSpecialtyId)) {
      setSpecialty(initialSpecialty as TeamSpecialtyId);
    }
  }, [initialSpecialty]);

  const currentScenario =
    METHODOLOGY_SCENARIOS.find((s) => s.id === scenarioId) ?? METHODOLOGY_SCENARIOS[0];

  const matchesSpecialty = (name: string) =>
    specialty === 'all' || (TEAM_SPECIALTY_MAP[name]?.includes(specialty) ?? false);

  const filteredBoard = BOARD_PROFILES.filter((m) => matchesSpecialty(m.name));
  const showChairman = filteredBoard.some((m) => m.name === CHAIRMAN_PROFILE.name);
  const otherBoard = filteredBoard.filter((m) => m.name !== CHAIRMAN_PROFILE.name);
  const filteredRegional = REGIONAL_LEADERS.filter((m) => matchesSpecialty(m.name));
  const honoraryChair = EXPERT_TEAM.find(
    (m) => m.name === '张美灵' && matchesSpecialty(m.name),
  );
  const filteredExperts = EXPERT_TEAM.filter(
    (m) =>
      (m.name === '冯运输' || m.name === '蔡良斌') &&
      matchesSpecialty(m.name),
  );
  const activeSpecialtyLabel =
    TEAM_SPECIALTY_OPTIONS.find((item) => item.id === specialty)?.label ?? '全部专业线';
  const totalMatched =
    filteredBoard.length +
    filteredRegional.length +
    filteredExperts.length +
    (honoraryChair ? 1 : 0);

  return (
    <div className="flex flex-col">
      <PageHeader
        title="走进立信"
        subtitle="承袭潘序伦博士1927年“立信”品牌与精神，成立于1996年，现为国际评估准则理事会（IVSC）成员及全国文明单位。"
        currentLabel="走进立信"
        stats={[
          { label: '创立历程', value: '1996–2026（30周年）' },
          { label: '品牌渊源', value: '1927年立信' },
          { label: '国际组织', value: 'IVSC成员' },
        ]}
        tabs={ABOUT_TABS}
        activeTab={tab}
        onTabChange={(id) => setTab(id as AboutTab)}
        tabsAriaLabel="走进立信子栏目"
      />

      {/* Tab 1: 立信简介 + 品牌渊源 + 评与估双轨方法论 */}
      {tab === 'profile' && (
        <div className="flex flex-col">
          {/* Band 1: Brand Heritage & Editorial Study Photo Spread */}
          <section className="w-full bg-white py-12 lg:py-16 border-b border-black/[0.08]">
            <div className="max-w-[1280px] mx-auto px-4 space-y-10">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                <div className="lg:col-span-6 space-y-5">
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <span className="w-5 h-[2px] bg-[#1447A6] shrink-0" aria-hidden="true" />
                      <span className="text-xs font-medium tracking-wide text-[#1447A6]">
                        立信简介与品牌传承
                      </span>
                    </div>
                    <h2 className="font-display text-2xl lg:text-[28px] font-medium tracking-tight leading-tight text-[#071A33]">
                      百年信誉沉淀，扎根上海服务全球
                    </h2>
                  </div>

                  <div className="space-y-3.5 text-[14px] leading-[1.75] text-neutral-700">
                    <p>
                      “立信”品牌在“中国现代会计之父”潘序伦博士（1893年至1985年）倡导下于1927年在上海创立。上海立信资产评估有限公司成立于1996年，是全国首批取得证券期货相关业务评估资质的机构之一，1998年在行业内率先建立ISO9001品质管理体系（香港品质保证局认证），同时持有国土资源部颁发的探矿权采矿权评估资格证书，为沪上少数兼营资产与矿权评估的专业机构。
                    </p>
                    <p>
                      公司“立信”与“LXA”注册商标连续9年获评上海市著名商标，2017年在欧盟和俄罗斯成功完成注册，2025年正式加入国际评估准则理事会（IVSC）并荣膺“全国文明单位”称号。目前业务遍布中国34个省市自治区及全球6大洲39个国家和地区。
                    </p>
                  </div>
                </div>

                <div className="lg:col-span-6">
                  <figure className="space-y-2">
                    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg border border-black/[0.08] bg-[#071A33]">
                      <img
                        src={EDITORIAL_STUDY_IMAGE}
                        alt="上海外滩窗景前的黄铜天平、深蓝线装专业报告与印章"
                        referrerPolicy="no-referrer"
                        className="absolute inset-0 w-full h-full object-cover object-[50%_52%]"
                      />
                    </div>
                    <figcaption className="text-xs text-neutral-500">
                      独立 · 客观 · 公正：以经得起资本市场与司法质证的专业报告锚定公允价值
                    </figcaption>
                  </figure>
                </div>
              </div>

              {/* Unboxed 4-column Heritage Rule Strip */}
              <div className="grid grid-cols-2 lg:grid-cols-4 border-t border-black/[0.08] pt-8">
                {HERITAGE_MILESTONES.map((item, idx) => (
                  <div
                    key={item.figure}
                    className={`space-y-1 border-black/[0.08] ${
                      idx % 2 === 1 ? 'border-l pl-5' : 'pr-5'
                    } ${
                      idx >= 2 ? 'border-t pt-5 mt-5 lg:border-t-0 lg:pt-0 lg:mt-0' : ''
                    } ${
                      idx === 0
                        ? 'lg:border-l-0 lg:pl-0 lg:pr-6'
                        : idx === HERITAGE_MILESTONES.length - 1
                        ? 'lg:border-l lg:pl-6 lg:pr-0'
                        : 'lg:border-l lg:px-6'
                    }`}
                  >
                    <div className="font-display text-3xl lg:text-[34px] font-medium text-[#071A33] tabular leading-none">
                      {item.figure}
                    </div>
                    <div className="text-[13px] font-medium text-[#1447A6] pt-1">{item.label}</div>
                    <p className="text-xs leading-snug text-neutral-600">{item.detail}</p>
                  </div>
                ))}
              </div>

              {/* Institutional Mission & Leadership Note (Pending Signed Chairman's Letter) */}
              <div className="mt-2 pt-8 border-t border-black/[0.08] grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                <div className="lg:col-span-3 space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="w-4 h-[2px] bg-[#1447A6] shrink-0" aria-hidden="true" />
                    <span className="text-xs font-medium text-[#1447A6]">三十周年 · 使命愿景</span>
                  </div>
                  <h3 className="font-display text-lg font-medium text-[#071A33]">
                    立信理念与领导致辞
                  </h3>
                  <button
                    type="button"
                    onClick={() => setTab('team')}
                    className="inline-flex items-center gap-1 text-xs font-medium text-[#1447A6] hover:text-[#071A33] cursor-pointer pt-1 transition-colors"
                  >
                    查看董事长及领导团队
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
                <div className="lg:col-span-9 bg-[#F8FAFC] border border-black/[0.08] border-l-[3px] border-l-[#071A33] rounded-lg px-6 py-5 space-y-2">
                  <blockquote className="font-display text-[16px] lg:text-[18px] leading-[1.65] text-[#071A33]">
                    “弘扬潘序伦博士倡导的‘信以立志、信以守身、信以处事、信以待人’立信精神，建成世界一流的资产评估公司。”
                  </blockquote>
                  <p className="text-xs text-neutral-500">
                    上海立信资产评估有限公司（1996–2026）· 董事长杨伟暾三十周年正式署名致辞审定更新中
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Band 2: Museum-Grade Pan Xulun Origin & Philosophy Spread */}
          <section className="w-full bg-[#F5F6F8] py-12 lg:py-16 border-b border-black/[0.08]">
            <div className="max-w-[1280px] mx-auto px-4 space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-4 border-b border-black/[0.08]">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="w-5 h-[2px] bg-[#1447A6] shrink-0" aria-hidden="true" />
                    <span className="text-xs font-medium tracking-wide text-[#1447A6]">
                      品牌渊源与执业哲学
                    </span>
                  </div>
                  <h2 className="font-display text-2xl lg:text-[28px] font-medium tracking-tight text-[#071A33]">
                    毋忘立信，当必有成
                  </h2>
                </div>
                <span className="text-xs text-neutral-500">潘序伦博士（1893-1985）题词 · 1983年</span>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 border border-black/[0.08] bg-white rounded-lg overflow-hidden">
                <div className="lg:col-span-6 bg-[linear-gradient(155deg,#FAFBFD_0%,#F1F4F8_100%)] p-6 lg:p-8 flex flex-col sm:flex-row items-center gap-6 lg:gap-8">
                  <div className="flex flex-col items-center sm:items-start gap-2.5 shrink-0">
                    <div className="w-[136px] sm:w-[148px] aspect-[212/278] overflow-hidden border border-black/[0.12] bg-white p-1.5">
                      <img
                        src={PAN_PORTRAIT_IMAGE}
                        alt="潘序伦博士肖像，中国现代会计之父"
                        className="w-full h-full object-cover object-top grayscale contrast-[1.04]"
                      />
                    </div>
                    <div className="text-center sm:text-left">
                      <div className="font-display text-[13px] font-medium text-[#071A33] tabular">
                        潘序伦（1893-1985）
                      </div>
                      <div className="text-xs text-neutral-500">中国现代会计之父</div>
                    </div>
                  </div>
                  <div className="flex-1 flex items-center justify-center sm:border-l sm:border-black/[0.08] sm:pl-6">
                    <img
                      src={PAN_CALLIGRAPHY_IMAGE}
                      alt="潘序伦博士1983年题词：信以立志，信以守身，信以处事，信以待人，毋忘立信，当必有成"
                      className="max-h-[216px] lg:max-h-[248px] w-auto max-w-full object-contain mix-blend-multiply select-none"
                    />
                  </div>
                </div>

                <div className="lg:col-span-6 flex flex-col divide-y divide-black/[0.08] border-t lg:border-t-0 lg:border-l border-black/[0.08]">
                  <div className="flex-1 p-6 lg:p-8 bg-white space-y-2">
                    <div className="flex items-baseline justify-between gap-2 pb-2 border-b border-black/[0.06]">
                      <div className="flex items-baseline gap-2.5">
                        <span className="font-display text-2xl font-medium text-[#071A33]">评</span>
                        <span className="text-sm font-medium text-[#071A33]">现值鉴证</span>
                      </div>
                      <span className="text-xs text-neutral-500">立足基准日</span>
                    </div>
                    <p className="text-[14px] leading-relaxed text-neutral-600">
                      立足基准日对存量资产、产权权属、财务真实性与表外无形资产执行严密清查核验，夯实估值结论客观底数，经受证券监管与司法质证检验。
                    </p>
                  </div>
                  <div className="flex-1 p-6 lg:p-8 bg-[#F8FAFC] space-y-2">
                    <div className="flex items-baseline justify-between gap-2 pb-2 border-b border-black/[0.06]">
                      <div className="flex items-baseline gap-2.5">
                        <span className="font-display text-2xl font-medium text-[#1447A6]">估</span>
                        <span className="text-sm font-medium text-[#071A33]">未来定价</span>
                      </div>
                      <span className="text-xs text-[#1447A6]">面向增量价值</span>
                    </div>
                    <p className="text-[14px] leading-relaxed text-neutral-600">
                      面向未来现金流、技术转化周期、国别风险与行业不确定性执行科学建模与多情景压力测试，为资本运作与战略决策提供前瞻价值锚点。
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Band 3: Airy Lixin-Blue Interactive Methodology Matrix */}
          <section className="w-full bg-[#EEF3FA] border-y border-[#1447A6]/[0.12] py-14 lg:py-16">
            <div className="max-w-[1280px] mx-auto px-4 space-y-8">
              <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 pb-5 border-b border-[#1447A6]/[0.14]">
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2">
                    <span className="w-5 h-[2px] bg-[#1447A6] shrink-0" aria-hidden="true" />
                    <span className="text-xs font-medium tracking-wide text-[#1447A6]">
                      方法论对照矩阵
                    </span>
                  </div>
                  <h2 className="font-display text-2xl lg:text-[28px] font-medium tracking-tight text-[#071A33]">
                    典型经济行为下的“评”与“估”双轨实施
                  </h2>
                </div>

                <div
                  role="tablist"
                  aria-label="方法论场景"
                  ref={scenarioTabsRef}
                  className="flex items-center gap-5 overflow-x-auto no-scrollbar border-b lg:border-b-0 border-black/[0.08] -mx-4 px-4 lg:mx-0 lg:px-0"
                >
                  {METHODOLOGY_SCENARIOS.map((s) => {
                    const active = s.id === currentScenario.id;
                    return (
                      <button
                        key={s.id}
                        role="tab"
                        type="button"
                        aria-selected={active}
                        onClick={() => setScenarioId(s.id)}
                        className={`relative pb-2 text-[13px] font-medium whitespace-nowrap cursor-pointer transition-colors ${
                          active ? 'text-[#071A33]' : 'text-neutral-500 hover:text-[#071A33]'
                        }`}
                      >
                        {s.label}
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

              <div className="grid grid-cols-1 lg:grid-cols-2 border border-black/[0.08] rounded-lg overflow-hidden divide-y lg:divide-y-0 lg:divide-x divide-black/[0.08] bg-white">
                <div className="p-6 lg:p-8 space-y-5">
                  <div className="space-y-2">
                    <div className="text-xs font-medium text-[#1447A6]">评 · 基准日存量鉴证</div>
                    <h3 className="font-display text-xl font-medium text-[#071A33]">
                      {currentScenario.pingTitle}
                    </h3>
                    <p className="text-[14px] leading-relaxed text-neutral-600">
                      {currentScenario.pingDescription}
                    </p>
                  </div>
                  <div className="divide-y divide-black/[0.08] border-t border-black/[0.08]">
                    {currentScenario.pingCheckpoints.map((pt) => (
                      <div key={pt} className="py-3 flex items-start gap-2.5 text-[13px] text-neutral-700">
                        <Check className="w-4 h-4 text-[#1447A6] shrink-0 mt-0.5" />
                        <span>{pt}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="p-6 lg:p-8 space-y-5 bg-[#F8FAFC]">
                  <div className="space-y-2">
                    <div className="text-xs font-medium text-[#1447A6]">估 · 未来价值预测</div>
                    <h3 className="font-display text-xl font-medium text-[#071A33]">
                      {currentScenario.guTitle}
                    </h3>
                    <p className="text-[14px] leading-relaxed text-neutral-600">
                      {currentScenario.guDescription}
                    </p>
                  </div>
                  <div className="divide-y divide-black/[0.08] border-t border-black/[0.08]">
                    {currentScenario.guModels.map((m) => (
                      <div key={m} className="py-3 flex items-start gap-2.5 text-[13px] text-neutral-700">
                        <Check className="w-4 h-4 text-[#1447A6] shrink-0 mt-0.5" />
                        <span>{m}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pt-2">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-[13px] leading-relaxed text-neutral-600 flex-1">
                  <div>
                    <span className="text-[#071A33] font-medium">执业准则：</span>
                    {currentScenario.standardBasis}
                  </div>
                  <div>
                    <span className="text-[#071A33] font-medium">核心交付：</span>
                    {currentScenario.deliverable}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => navigate('contact', { topic: currentScenario.label })}
                  className="inline-flex items-center gap-1.5 h-9 px-4 rounded-lg text-[13px] font-medium text-white bg-[#071A33] hover:bg-[#1447A6] whitespace-nowrap shrink-0 cursor-pointer self-start lg:self-auto transition-all duration-150"
                >
                  咨询此场景方案
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </section>
        </div>
      )}

      {/* Tab 2: 资质、荣誉时间轴与行业贡献 */}
      {tab === 'credentials' && (
        <div className="flex flex-col">
          <section className="w-full bg-white py-12 lg:py-16 border-b border-black/[0.08]">
            <div className="max-w-[1280px] mx-auto px-4 space-y-8">
              <div className="space-y-1.5">
                <div className="flex items-center gap-2">
                  <span className="w-5 h-[2px] bg-[#1447A6] shrink-0" aria-hidden="true" />
                  <span className="text-xs font-medium tracking-wide text-[#1447A6]">
                    执业资质与品牌公信力
                  </span>
                </div>
                <h2 className="font-display text-2xl lg:text-[28px] font-medium tracking-tight text-[#071A33]">
                  完备执业牌照与国家级行业荣誉
                </h2>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 border border-black/[0.08] rounded-lg overflow-hidden divide-y lg:divide-y-0 lg:divide-x divide-black/[0.08]">
                {CREDENTIALS_AND_HONORS.map((group, gIdx) => (
                  <div key={group.title} className={`p-6 lg:p-8 space-y-4 ${gIdx === 1 ? 'bg-[#F8FAFC]' : 'bg-white'}`}>
                    <h3 className="font-display text-xl font-medium text-[#071A33] pb-3 border-b border-black/[0.08]">
                      {group.title}
                    </h3>
                    <div className="divide-y divide-black/[0.06]">
                      {group.items.map((item, idx) => (
                        <div key={item} className="py-3.5 flex items-baseline gap-4">
                          <span className="text-xs font-medium text-[#1447A6] tabular shrink-0 w-5">
                            {`0${idx + 1}`}
                          </span>
                          <span className="text-[14px] leading-relaxed text-neutral-800">{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              {/* Party-Building, National Civilized Unit & Social Responsibility Strip */}
              <div className="grid grid-cols-1 md:grid-cols-3 border border-black/[0.08] rounded-lg overflow-hidden divide-y md:divide-y-0 md:divide-x divide-black/[0.08] bg-[#F8FAFC]">
                {[
                  {
                    tag: '党建引领',
                    title: '先进基层党组织',
                    detail: '2012年公司党总支获评“上海市创先争优先进基层党组织”，坚持党建工作与执业质量、职业道德建设深度融合。',
                  },
                  {
                    tag: '精神文明',
                    title: '2025年“全国文明单位”',
                    detail: '此前连续5届获评“上海市文明单位”，并先后荣膺全国总工会“模范职工小家”、全国妇联“巾帼文明岗”。',
                  },
                  {
                    tag: '产学研与公益',
                    title: '校企合作与志愿服务',
                    detail: '与六所高校开展产学研基地共建及评估硕导培养，常态化开展社区志愿服务、慰问孤老与爱心公益捐赠。',
                  },
                ].map((item) => (
                  <div key={item.title} className="p-6 space-y-2">
                    <div className="text-xs font-medium text-[#1447A6]">{item.tag}</div>
                    <h3 className="font-display text-lg font-medium text-[#071A33]">{item.title}</h3>
                    <p className="text-[13px] leading-relaxed text-neutral-600">{item.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section className="w-full bg-[#F5F6F8] py-12 lg:py-16">
            <div className="max-w-[1280px] mx-auto px-4 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              <div className="lg:col-span-5 space-y-5">
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2">
                    <span className="w-5 h-[2px] bg-[#1447A6] shrink-0" aria-hidden="true" />
                    <span className="text-xs font-medium tracking-wide text-[#1447A6]">
                      2012至2025
                    </span>
                  </div>
                  <h2 className="font-display text-2xl font-medium tracking-tight text-[#071A33]">
                    重要荣誉时间轴
                  </h2>
                </div>
                <div className="border-t border-black/[0.12] divide-y divide-black/[0.08]">
                  {HONOR_TIMELINE.map((h) => (
                    <div key={h.year} className="py-3.5 flex items-baseline gap-5">
                      <span className="font-display text-base font-medium text-[#1447A6] tabular w-12 shrink-0">
                        {h.year}
                      </span>
                      <span className="text-[14px] leading-relaxed text-neutral-800">{h.event}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-7 space-y-5">
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2">
                    <span className="w-5 h-[2px] bg-[#1447A6] shrink-0" aria-hidden="true" />
                    <span className="text-xs font-medium tracking-wide text-[#1447A6]">
                      2004至2025
                    </span>
                  </div>
                  <h2 className="font-display text-2xl font-medium tracking-tight text-[#071A33]">
                    代表性行业贡献与准则研究
                  </h2>
                </div>
                <div className="border-t border-black/[0.12] divide-y divide-black/[0.08]">
                  {INDUSTRY_CONTRIBUTIONS.map((c) => (
                    <div
                      key={`${c.year}-${c.item.slice(0, 8)}`}
                      className="py-3.5 flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-5"
                    >
                      <span className="text-xs font-medium text-[#071A33] tabular sm:w-20 shrink-0">
                        {c.year}
                      </span>
                      <span className="text-[14px] leading-relaxed text-neutral-700">{c.item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>
        </div>
      )}

      {/* Tab 3: 组织架构与三级质控系统 */}
      {tab === 'governance' && (
        <div className="flex flex-col">
          <section className="w-full bg-white py-12 lg:py-16 border-b border-black/[0.08]">
            <div className="max-w-[1280px] mx-auto px-4 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              <div className="lg:col-span-6 space-y-5">
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2">
                    <span className="w-5 h-[2px] bg-[#1447A6] shrink-0" aria-hidden="true" />
                    <span className="text-xs font-medium tracking-wide text-[#1447A6]">
                      现代治理体系
                    </span>
                  </div>
                  <h2 className="font-display text-2xl lg:text-[28px] font-medium tracking-tight text-[#071A33]">
                    {GOVERNANCE_STRUCTURE.governanceTitle}
                  </h2>
                  <p className="text-[14px] leading-relaxed text-neutral-600">
                    {GOVERNANCE_STRUCTURE.governanceSummary}
                  </p>
                </div>

                <div className="border-t border-black/[0.1] divide-y divide-black/[0.08]">
                  {[
                    {
                      tier: '独立性',
                      desc: '承接重大并购、国资交易及司法鉴证前强制执行利益冲突排查与独立性声明签署',
                    },
                    { tier: '治理层', desc: '股东会、董事会、监事会与经理层权责分明、有效制衡' },
                    { tier: '质量控', desc: '项目经理、总评估师与法定代表人三级审核制度' },
                    { tier: '风险防', desc: '严格按监管要求提取风险基金并投保执业责任保险' },
                  ].map((row) => (
                    <div
                      key={row.tier}
                      className="py-4 flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-5"
                    >
                      <span className="text-xs font-medium text-[#1447A6] sm:w-14 shrink-0">
                        {row.tier}
                      </span>
                      <span className="text-[14px] leading-relaxed text-neutral-800">{row.desc}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-6 space-y-5">
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2">
                    <span className="w-5 h-[2px] bg-[#1447A6] shrink-0" aria-hidden="true" />
                    <span className="text-xs font-medium tracking-wide text-[#1447A6]">
                      部门设置
                    </span>
                  </div>
                  <h2 className="font-display text-2xl font-medium tracking-tight text-[#071A33]">
                    职能与业务组织矩阵
                  </h2>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 border-t border-l border-black/[0.08] rounded-lg overflow-hidden">
                  {GOVERNANCE_STRUCTURE.departments.map((dept, idx) => (
                    <div
                      key={dept}
                      className="bg-[#F8FAFC] hover:bg-white border-r border-b border-black/[0.08] p-4 space-y-1 transition-colors"
                    >
                      <div className="text-xs text-neutral-400 tabular">
                        {String(idx + 1).padStart(2, '0')}
                      </div>
                      <div className="text-[14px] font-medium text-[#071A33] leading-snug">
                        {dept}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          <section className="w-full bg-[#EEF3FA] border-y border-[#1447A6]/[0.12] py-14 lg:py-16">
            <div className="max-w-[1280px] mx-auto px-4 space-y-8">
              <div className="space-y-1.5 pb-4 border-b border-[#1447A6]/[0.14]">
                <div className="flex items-center gap-2">
                  <span className="w-5 h-[2px] bg-[#1447A6] shrink-0" aria-hidden="true" />
                  <span className="text-xs font-medium tracking-wide text-[#1447A6]">
                    质量控制体系
                  </span>
                </div>
                <h2 className="font-display text-2xl lg:text-[28px] font-medium tracking-tight text-[#071A33]">
                  ISO9001引领的三支柱全流程质控机制
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 border border-black/[0.08] rounded-lg overflow-hidden divide-y md:divide-y-0 md:divide-x divide-black/[0.08] bg-white">
                {QUALITY_CONTROL_PILLARS.map((pillar) => (
                  <div key={pillar.index} className="p-6 lg:p-8 space-y-3">
                    <div className="font-display text-3xl font-medium text-[#1447A6] tabular leading-none">
                      {pillar.index}
                    </div>
                    <h3 className="font-display text-lg font-medium text-[#071A33]">
                      {pillar.title}
                    </h3>
                    <p className="text-[13px] leading-relaxed text-neutral-600">
                      {pillar.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </div>
      )}

      {/* Tab 4: 公司团队 */}
      {tab === 'team' && (
        <div className="flex flex-col">
          {/* Talent Charts */}
          <section className="w-full bg-white py-12 lg:py-16 border-b border-black/[0.08]">
            <div className="max-w-[1280px] mx-auto px-4 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
              <div className="lg:col-span-7 space-y-5">
                <div className="flex items-end justify-between gap-3 pb-3 border-b border-black/[0.08]">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="w-5 h-[2px] bg-[#1447A6] shrink-0" aria-hidden="true" />
                      <span className="text-xs font-medium tracking-wide text-[#1447A6]">
                        人才结构
                      </span>
                    </div>
                    <h2 className="font-display text-2xl font-medium text-[#071A33]">
                      专业资质与职称构成
                    </h2>
                  </div>
                  <span className="text-xs font-medium text-[#1447A6] tabular">
                    合计 {TALENT_STRUCTURE.totalCredentials} 人次
                  </span>
                </div>
                <div className="space-y-3.5">
                  {TALENT_STRUCTURE.credentialsBreakdown.map((item) => (
                    <div key={item.label} className="space-y-1.5">
                      <div className="flex items-center justify-between text-[13px]">
                        <span className="text-neutral-800 font-medium">{item.label}</span>
                        <span className="text-[#071A33] font-medium tabular">{item.pct}%</span>
                      </div>
                      <div className="h-2 w-full bg-[#EEF2F6] overflow-hidden">
                        <div className="h-full bg-[#1447A6]" style={{ width: `${item.pct}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-5 space-y-5">
                <div className="pb-3 border-b border-black/[0.08] space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="w-5 h-[2px] bg-[#1447A6] shrink-0" aria-hidden="true" />
                    <span className="text-xs font-medium tracking-wide text-[#1447A6]">
                      学术背景
                    </span>
                  </div>
                  <h2 className="font-display text-2xl font-medium text-[#071A33]">
                    学历层次分布
                  </h2>
                </div>
                <div className="space-y-3.5">
                  {TALENT_STRUCTURE.educationBreakdown.map((item) => (
                    <div key={item.label} className="space-y-1.5">
                      <div className="flex items-center justify-between text-[13px]">
                        <span className="text-neutral-800 font-medium">{item.label}</span>
                        <span className="text-[#071A33] font-medium tabular">{item.pct}%</span>
                      </div>
                      <div className="h-2 w-full bg-[#EEF2F6] overflow-hidden">
                        <div className="h-full bg-[#071A33]" style={{ width: `${item.pct}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
                <p className="text-xs leading-relaxed text-neutral-500 pt-2">
                  多学科复合背景团队，专业人才数量与资历位居国内同行业前列。
                </p>
              </div>
            </div>
          </section>

          {/* Kroll / CBRE Style Specialty Line Filter Bar */}
          <section className="w-full bg-[#F5F6F8] py-12 lg:py-16 border-b border-black/[0.08]">
            <div className="max-w-[1280px] mx-auto px-4 space-y-8">
              <div className="space-y-4 pb-5 border-b border-black/[0.1]">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="w-5 h-[2px] bg-[#1447A6] shrink-0" aria-hidden="true" />
                      <span className="text-xs font-medium tracking-wide text-[#1447A6]">
                        核心领导与专家检索
                      </span>
                    </div>
                    <h2 className="font-display text-2xl lg:text-[28px] font-medium text-[#071A33]">
                      按专业线查找负责人与签字专家
                    </h2>
                  </div>
                  <div className="flex items-center gap-4 text-xs text-neutral-500">
                    <span className="tabular">
                      当前匹配 {totalMatched} 位核心人员
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        navigate('contact', {
                          topic: specialty === 'all' ? '综合评估咨询' : activeSpecialtyLabel,
                        })
                      }
                      className="inline-flex items-center gap-1 font-medium text-[#1447A6] hover:text-[#071A33] cursor-pointer whitespace-nowrap transition-colors"
                    >
                      联系该专业线团队
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                <div
                  role="tablist"
                  aria-label="按专业线筛选专家"
                  ref={specialtyTabsRef}
                  className="flex items-center gap-x-6 overflow-x-auto no-scrollbar border-t border-black/[0.08] pt-3 -mx-4 px-4 sm:mx-0 sm:px-0"
                >
                  {TEAM_SPECIALTY_OPTIONS.map((option) => {
                    const active = specialty === option.id;
                    return (
                      <button
                        key={option.id}
                        role="tab"
                        type="button"
                        aria-selected={active}
                        onClick={() => setSpecialty(option.id)}
                        className={`relative pb-1.5 text-[13px] font-medium whitespace-nowrap cursor-pointer transition-colors ${
                          active ? 'text-[#071A33]' : 'text-neutral-500 hover:text-[#071A33]'
                        }`}
                      >
                        {option.label}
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

              {showChairman && (
                <div className="space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 sm:gap-2">
                    <h3 className="font-display text-xl font-medium text-[#071A33]">
                      董事长
                    </h3>
                  </div>
                  <article className="bg-white border border-black/[0.08] rounded-lg overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
                    <div className="lg:col-span-5 bg-[#2E251C] border-b lg:border-b-0 lg:border-r border-black/[0.08] flex items-center justify-center overflow-hidden">
                      <img
                        src={CHAIRMAN_PROFILE.photo}
                        alt={`${CHAIRMAN_PROFILE.name} ${CHAIRMAN_PROFILE.title}`}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover object-top block"
                      />
                    </div>
                    <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-center gap-6">
                      <div className="space-y-2 pb-5 border-b border-black/[0.08]">
                        <div className="flex items-center gap-2">
                          <span className="w-5 h-[2px] bg-[#1447A6] shrink-0" aria-hidden="true" />
                          <span className="text-xs font-medium tracking-wide text-[#1447A6]">
                            领导团队 · 董事长
                          </span>
                        </div>
                        <h4 className="font-display text-3xl lg:text-[34px] font-medium tracking-tight text-[#071A33]">
                          {CHAIRMAN_PROFILE.name}
                        </h4>
                        <p className="text-[14px] font-medium text-neutral-700">
                          {CHAIRMAN_PROFILE.title}
                        </p>
                      </div>

                      <div className="space-y-4 text-[14px] leading-[1.85] text-neutral-700">
                        {CHAIRMAN_PROFILE.paragraphs.map((para) => (
                          <p key={para}>{para}</p>
                        ))}
                      </div>
                    </div>
                  </article>
                </div>
              )}

              {honoraryChair && (
                <div className="space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 sm:gap-2">
                    <h3 className="font-display text-xl font-medium text-[#071A33]">
                      名誉董事长
                    </h3>
                    <span className="text-xs text-neutral-500">资深评估专家 · 准则与治理把关</span>
                  </div>
                  <article className="bg-white border border-black/[0.08] border-l-[3px] border-l-[#071A33] rounded-lg overflow-hidden flex flex-col sm:flex-row items-stretch">
                    {honoraryChair.photo && (
                      <div className="sm:w-[210px] lg:w-[230px] shrink-0 bg-[#E8E6E1] border-b sm:border-b-0 sm:border-r border-black/[0.08] flex items-center justify-center p-4 sm:p-0">
                        <div className="w-full max-w-[240px] sm:max-w-none aspect-[2/3] sm:h-full overflow-hidden rounded sm:rounded-none">
                          <img
                            src={honoraryChair.photo}
                            alt={`${honoraryChair.name} ${honoraryChair.role}`}
                            referrerPolicy="no-referrer"
                            loading="lazy"
                            className="w-full h-full object-cover object-top block"
                          />
                        </div>
                      </div>
                    )}
                    <div className="flex-1 p-6 sm:p-8 lg:p-10 flex flex-col justify-center gap-5">
                      <div className="space-y-2 pb-4 border-b border-black/[0.08]">
                        <div className="flex items-center gap-2">
                          <span className="w-5 h-[2px] bg-[#1447A6] shrink-0" aria-hidden="true" />
                          <span className="text-xs font-medium tracking-wide text-[#1447A6]">
                            荣誉领导 · 名誉董事长
                          </span>
                        </div>
                        <h4 className="font-display text-2xl lg:text-[30px] font-medium tracking-tight text-[#071A33]">
                          {honoraryChair.name}
                        </h4>
                        <p className="text-[14px] font-medium text-neutral-700">
                          {honoraryChair.role}
                        </p>
                      </div>
                      <div className="space-y-2.5 text-[14px] leading-[1.8]">
                        <p className="text-[#071A33]">
                          {honoraryChair.credentials}
                        </p>
                        <p className="text-neutral-600">
                          {honoraryChair.specialty}
                        </p>
                      </div>
                    </div>
                  </article>
                </div>
              )}

              {otherBoard.length > 0 && (
                <div className="space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 sm:gap-2">
                    <h3 className="font-display text-xl font-medium text-[#071A33]">
                      董事会成员与核心高管
                    </h3>
                  </div>
                  <div
                    className={`grid grid-cols-1 border-t border-l border-black/[0.08] rounded-lg overflow-hidden bg-white ${
                      otherBoard.length === 1
                        ? 'md:grid-cols-1'
                        : otherBoard.length === 2 || otherBoard.length === 4
                        ? 'md:grid-cols-2'
                        : 'md:grid-cols-2 lg:grid-cols-3'
                    }`}
                  >
                    {otherBoard.map((member) => {
                      const single = otherBoard.length === 1;
                      return (
                        <article
                          key={member.name}
                          className={`group border-r border-b border-black/[0.08] bg-white hover:bg-[#F8FAFC] transition-colors ${
                            single ? 'grid grid-cols-1 md:grid-cols-12' : 'flex flex-col'
                          }`}
                        >
                          <div
                            className={`relative overflow-hidden bg-[#2E251C] ${
                              single
                                ? 'md:col-span-4 aspect-square md:aspect-auto md:min-h-[280px] border-b md:border-b-0 md:border-r border-black/[0.08]'
                                : 'aspect-square w-full border-b border-black/[0.08]'
                            }`}
                          >
                            <img
                              src={member.photo}
                              alt={`${member.name} ${member.title}`}
                              referrerPolicy="no-referrer"
                              loading="lazy"
                              className="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                            />
                          </div>
                          <div
                            className={`p-5 sm:p-6 flex flex-col justify-between gap-4 ${
                              single ? 'md:col-span-8 md:p-8' : 'flex-1'
                            }`}
                          >
                            <div className="space-y-2">
                              <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
                                <h4 className="font-display text-xl lg:text-[22px] font-medium text-[#071A33]">
                                  {member.name}
                                </h4>
                                <span className="text-xs font-medium text-[#1447A6]">
                                  {member.title}
                                </span>
                              </div>
                              <p className="text-xs leading-relaxed text-neutral-500">
                                {member.credentials}
                              </p>
                            </div>
                            <p className="text-[13px] leading-[1.75] text-neutral-700 pt-3 border-t border-black/[0.06]">
                              {member.summary}
                            </p>
                          </div>
                        </article>
                      );
                    })}
                  </div>
                </div>
              )}

              {filteredRegional.length > 0 && (
                <div className="space-y-4">
                  <h3 className="font-display text-xl font-medium text-[#071A33]">
                    区域团队与央企事业部负责人
                  </h3>
                  <div
                    className={`grid grid-cols-1 border-t border-l border-black/[0.08] rounded-lg overflow-hidden bg-white ${
                      filteredRegional.length === 1
                        ? 'md:grid-cols-1'
                        : filteredRegional.length === 2
                        ? 'md:grid-cols-2'
                        : 'md:grid-cols-2 lg:grid-cols-3'
                    }`}
                  >
                    {filteredRegional.map((leader) => (
                      <article
                        key={leader.name}
                        className="group p-5 border-r border-b border-black/[0.08] bg-white hover:bg-[#F8FAFC] flex items-start gap-4 transition-colors"
                      >
                        <div className="w-20 h-20 sm:w-[88px] sm:h-[88px] shrink-0 rounded-md overflow-hidden border border-black/[0.08] bg-[#2E251C]">
                          <img
                            src={leader.photo}
                            alt={`${leader.name} ${leader.role}`}
                            referrerPolicy="no-referrer"
                            loading="lazy"
                            className="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                          />
                        </div>
                        <div className="min-w-0 flex-1 space-y-1.5">
                          <div className="flex flex-wrap items-baseline justify-between gap-x-2 gap-y-0.5">
                            <h4 className="font-display text-lg font-medium text-[#071A33]">
                              {leader.name}
                            </h4>
                            <span className="text-xs font-medium text-[#1447A6]">{leader.role}</span>
                          </div>
                          <p className="text-[13px] leading-relaxed text-neutral-600">{leader.bio}</p>
                        </div>
                      </article>
                    ))}
                  </div>
                </div>
              )}

              {specialty === 'all' && (
                <div className="pt-2">
                  <figure className="bg-white border border-black/[0.08] rounded-lg overflow-hidden">
                    <div className="w-full overflow-hidden bg-[#2E251C]">
                      <img
                        src={TEAM_BOARD_GROUP_IMAGE}
                        alt="上海立信资产评估有限公司董事会核心团队合影"
                        referrerPolicy="no-referrer"
                        loading="lazy"
                        className="w-full h-auto block"
                      />
                    </div>
                    <figcaption className="px-5 py-3 border-t border-black/[0.08] flex flex-wrap items-center justify-between gap-2 text-xs text-neutral-500">
                      <span className="font-medium text-[#071A33]">董事会核心成员合影</span>
                      <span>左起：舒英、朱宏强、杨伟暾、谢岭、于学滋</span>
                    </figcaption>
                  </figure>
                </div>
              )}

              {filteredExperts.length > 0 && (
                <div className="space-y-4">
                  <h3 className="font-display text-xl font-medium text-[#071A33]">
                    资深专家与工程技术骨干
                  </h3>
                  <div
                    className={`grid grid-cols-1 border-t border-l border-black/[0.08] rounded-lg overflow-hidden bg-white ${
                      filteredExperts.length === 1
                        ? 'md:grid-cols-1'
                        : filteredExperts.length === 2
                        ? 'md:grid-cols-2'
                        : 'md:grid-cols-3'
                    }`}
                  >
                    {filteredExperts.map((member) => (
                      <div
                        key={member.name}
                        className="p-5 border-r border-b border-black/[0.08] space-y-1.5"
                      >
                        <div className="flex items-baseline justify-between gap-2">
                          <span className="font-display text-lg font-medium text-[#071A33]">
                            {member.name}
                          </span>
                          <span className="text-xs font-medium text-[#1447A6]">{member.role}</span>
                        </div>
                        <p className="text-xs text-neutral-500">{member.credentials}</p>
                        <p className="text-[13px] leading-relaxed text-neutral-700 pt-1">
                          {member.specialty}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </section>

          {/* Department Heads Directory */}
          <section className="w-full bg-white py-12 lg:py-16">
            <div className="max-w-[1280px] mx-auto px-4 space-y-6">
              <div className="space-y-1 pb-2 border-b border-black/[0.08]">
                <h3 className="font-display text-xl font-medium text-[#071A33]">
                  业务部部长及专业部门负责人
                </h3>
              </div>
              <figure className="border border-black/[0.08] rounded-lg overflow-hidden bg-[#F3F4F6]">
                <img
                  src={TEAM_ALL_GROUP_IMAGE}
                  alt="上海立信资产评估有限公司业务团队与部门负责人合影"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  className="w-full h-auto block"
                />
              </figure>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 border-t border-l border-black/[0.08]">
                {DEPARTMENT_HEADS.map((item) => (
                  <div
                    key={item.department}
                    className="border-r border-b border-black/[0.08] px-4 py-3 flex items-center justify-between gap-3 text-[13px]"
                  >
                    <span className="text-neutral-500 shrink-0">{item.department}</span>
                    <span className="text-[#071A33] font-medium text-right">{item.head}</span>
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
