import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, ChevronDown, Globe, Menu, X } from 'lucide-react';
import { LOGO_IMAGE, LOGO_WHITE_IMAGE, PRACTICE_AREAS } from '../data/lixinData';
import { navigate, RouteKey } from '../lib/router';
import { useBodyScrollLock } from '../lib/useBodyScrollLock';

interface NavbarProps {
  activePage: RouteKey;
  isEnglish?: boolean;
}

interface SubNavLink {
  label: string;
  desc: string;
  page: RouteKey;
  query?: Record<string, string>;
}

interface NavItemConfig {
  key: RouteKey;
  label: string;
  overviewTitle?: string;
  overviewDesc?: string;
  children?: SubNavLink[];
}

const NAV_ITEMS: NavItemConfig[] = [
  { key: 'home', label: '首页' },
  {
    key: 'about',
    label: '走进立信',
    overviewTitle: '走进立信',
    overviewDesc: '承袭1927年潘序伦博士“立信”品牌，全国首批证券期货评估机构及全国文明单位。',
    children: [
      {
        label: '立信简介与品牌传承',
        desc: '1927年品牌渊源与“评·估”双轨方法论',
        page: 'about',
        query: { tab: 'profile' },
      },
      {
        label: '资质荣誉与行业贡献',
        desc: '证券、矿权等全牌照资质及2012至2025年荣誉轴',
        page: 'about',
        query: { tab: 'credentials' },
      },
      {
        label: '组织架构与质控体系',
        desc: '现代治理架构及ISO9001三级审核机制',
        page: 'about',
        query: { tab: 'governance' },
      },
      {
        label: '公司团队与专家检索',
        desc: '按六大专业线快速查找签字专家与负责人',
        page: 'about',
        query: { tab: 'team' },
      },
    ],
  },
  {
    key: 'practices',
    label: '服务领域',
    overviewTitle: '服务领域',
    overviewDesc: '覆盖资本运作、跨境交易、矿产资源、房地产与数据资产的全谱系专业评估服务。',
    children: PRACTICE_AREAS.map((area) => ({
      label: area.title,
      desc: area.categoryLabel,
      page: 'practices' as RouteKey,
      query: { id: area.id },
    })),
  },
  {
    key: 'mandates',
    label: '公司业绩',
    overviewTitle: '公司业绩',
    overviewDesc: '三十年央国企与上市公司标杆项目沉淀，业务覆盖全国34省市与全球6大洲39国。',
    children: [
      {
        label: '标杆业绩案例库',
        desc: '按行业与经济行为筛选12宗公开代表项目',
        page: 'mandates',
        query: { tab: 'cases' },
      },
      {
        label: '全球与全国分布',
        desc: '34省市协作网络与6大洲39国跨境案例',
        page: 'mandates',
        query: { tab: 'distribution' },
      },
      {
        label: '2011至2025收入与历程',
        desc: '年度业务收入增长图与关键发展里程碑',
        page: 'mandates',
        query: { tab: 'revenue' },
      },
    ],
  },
  {
    key: 'members',
    label: '立信成员',
    overviewTitle: '立信成员',
    overviewDesc: '整合上海总部、北京央企事业部、专业子公司及区域分支机构，实现全国一体化执业协同。',
    children: [
      {
        label: '上海总部',
        desc: '总部统筹八大业务部与三级质量复核',
        page: 'members',
        query: { group: '总部', member: 'shanghai-hq' },
      },
      {
        label: '专业子公司',
        desc: '中城联行、投资咨询、天友资信及宁波立信',
        page: 'members',
        query: { group: '子公司' },
      },
      {
        label: '北京分公司',
        desc: '矿业权、油气资源与财政部预算评审',
        page: 'members',
        query: { group: '分公司', member: 'beijing' },
      },
      {
        label: '央企事业部',
        desc: '中央企业股改上市、重组与跨境并购',
        page: 'members',
        query: { group: '分公司', member: 'beijing-soe' },
      },
      {
        label: '深圳分公司',
        desc: '粤港澳大湾区上市重组与涉讼鉴证',
        page: 'members',
        query: { group: '分公司', member: 'shenzhen' },
      },
      {
        label: '江苏分公司与办事处',
        desc: '江苏国资、司法评估及上市公司服务',
        page: 'members',
        query: { group: '分公司', member: 'jiangsu' },
      },
      {
        label: '湖北分公司',
        desc: '华中区域股权收购与商誉减值测试',
        page: 'members',
        query: { group: '分公司', member: 'hubei' },
      },
      {
        label: '宁波立信',
        desc: '港口航运、金融及长三角南翼评估服务',
        page: 'members',
        query: { group: '子公司', member: 'ningbo' },
      },
    ],
  },
  {
    key: 'insights',
    label: '新闻中心',
    overviewTitle: '新闻中心',
    overviewDesc: '发布立信要闻、前沿跨境与数据资产专业洞察及监管实务动态。',
    children: [
      {
        label: '全部发布',
        desc: '浏览最新要闻、专业洞察与行业动态',
        page: 'insights',
        query: { category: 'all' },
      },
      {
        label: '立信新闻',
        desc: '品牌荣誉、重要签约与机构动态',
        page: 'insights',
        query: { category: '立信新闻' },
      },
      {
        label: '专业洞察',
        desc: '估值准则、跨境定价与数据入表研究',
        page: 'insights',
        query: { category: '专业洞察' },
      },
      {
        label: '行业动态',
        desc: '监管指引、评估政策与市场热点追踪',
        page: 'insights',
        query: { category: '行业动态' },
      },
      {
        label: '准则研究与课题',
        desc: '11项准则起草、国资清单与数据资产课题',
        page: 'insights',
        query: { category: 'research' },
      },
    ],
  },
  { key: 'careers', label: '诚聘英才' },
];

const EN_NAV_LINKS: { id: string; label: string }[] = [
  { id: 'en-overview', label: 'Overview' },
  { id: 'en-credentials', label: 'Projects' },
  { id: 'en-practices', label: 'Services' },
  { id: 'en-quality', label: 'Quality' },
  { id: 'en-team', label: 'Team' },
  { id: 'en-heritage', label: 'Heritage' },
];

function scrollToSection(id: string) {
  const el = document.getElementById(id);
  if (el) {
    el.scrollIntoView({ block: 'start' });
  }
}

export const Navbar: React.FC<NavbarProps> = ({ activePage, isEnglish: isEnglishProp }) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<RouteKey | null>(null);
  const [openDropdown, setOpenDropdown] = useState<RouteKey | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const closeTimerRef = useRef<number | null>(null);
  const headerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenDropdown(null);
        setMobileOpen(false);
      }
    };
    const onPointerDown = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('mousedown', onPointerDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('mousedown', onPointerDown);
    };
  }, []);

  useEffect(() => {
    return () => {
      if (closeTimerRef.current !== null) window.clearTimeout(closeTimerRef.current);
    };
  }, []);

  useBodyScrollLock(mobileOpen);

  const clearCloseTimer = () => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  const handleOpenDropdown = (key: RouteKey) => {
    clearCloseTimer();
    setOpenDropdown(key);
  };

  const handleScheduleClose = () => {
    clearCloseTimer();
    closeTimerRef.current = window.setTimeout(() => {
      setOpenDropdown(null);
    }, 120);
  };

  const go = (page: RouteKey, query?: Record<string, string>) => {
    clearCloseTimer();
    setOpenDropdown(null);
    setMobileOpen(false);
    navigate(page, query);
  };

  const isEnglish = isEnglishProp ?? activePage === 'en';
  const isLegalPage = activePage === 'privacy' || activePage === 'compliance';
  const isOverlayHero =
    (activePage === 'home' || activePage === 'en') && !scrolled && !mobileOpen && !openDropdown;
  const activeMenuConfig = !isEnglish && openDropdown
    ? NAV_ITEMS.find((item) => item.key === openDropdown && item.children?.length)
    : undefined;

  const handleEnAnchor = (id: string) => {
    setMobileOpen(false);
    if (activePage === 'en') {
      scrollToSection(id);
    } else {
      navigate('en');
      window.setTimeout(() => scrollToSection(id), 120);
    }
  };

  const handleToggleLanguage = () => {
    if (isLegalPage) {
      go(activePage, isEnglish ? undefined : { lang: 'en' });
    } else {
      go(isEnglish ? 'home' : 'en');
    }
  };

  return (
    <header
      ref={headerRef}
      onMouseLeave={handleScheduleClose}
      className="fixed top-0 left-0 right-0 z-40"
    >
      {/* Main Architectural Top Bar */}
      <div
        className={`w-full border-b transition-colors duration-150 ${
          isOverlayHero
            ? 'bg-[#071A33]/68 backdrop-blur-md border-white/[0.12] text-white'
            : 'bg-white/98 backdrop-blur-md border-black/[0.08] text-[#071A33]'
        }`}
      >
        <div className="max-w-[1280px] mx-auto h-14 px-4 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line transparent brand lockup */}
          <button
            type="button"
            onClick={() =>
              isEnglish
                ? activePage === 'en'
                  ? window.scrollTo({ top: 0, behavior: 'smooth' })
                  : go('en')
                : go('home')
            }
            aria-label={
              isEnglish
                ? 'Shanghai Lixin Appraisal Co., Ltd. · Back to top'
                : '上海立信资产评估有限公司 · 返回首页'
            }
            className="inline-flex items-center shrink-0 cursor-pointer transition-opacity hover:opacity-85"
          >
            <img
              src={isOverlayHero ? LOGO_WHITE_IMAGE : LOGO_IMAGE}
              alt={isEnglish ? 'Shanghai Lixin Appraisal Co., Ltd.' : '上海立信资产评估有限公司'}
              className="h-7 w-auto block"
            />
          </button>

          {/* Zone 2: Clean typographic navigation links with underline indicator */}
          <nav
            aria-label={isEnglish ? 'Primary navigation' : '主导航'}
            className="hidden lg:flex items-center gap-6 h-full"
          >
            {isEnglish
              ? EN_NAV_LINKS.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleEnAnchor(item.id)}
                    className={`relative h-full inline-flex items-center text-[13px] font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150 ${
                      isOverlayHero
                        ? 'text-white/85 hover:text-white'
                        : 'text-neutral-600 hover:text-[#071A33]'
                    }`}
                  >
                    {item.label}
                  </button>
                ))
              : NAV_ITEMS.map((item) => {
                  const active = activePage === item.key;
                  const isOpen = openDropdown === item.key;
                  const hasMenu = Boolean(item.children && item.children.length > 0);
                  return (
                    <div
                      key={item.key}
                      className="relative h-full flex items-center"
                      onMouseEnter={() =>
                        hasMenu ? handleOpenDropdown(item.key) : handleScheduleClose()
                      }
                    >
                      <button
                        type="button"
                        aria-current={active ? 'page' : undefined}
                        aria-expanded={hasMenu ? isOpen : undefined}
                        aria-haspopup={hasMenu ? 'true' : undefined}
                        onClick={() => go(item.key)}
                        className={`relative h-full inline-flex items-center gap-1 text-[13px] font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150 ${
                          isOverlayHero
                            ? active || isOpen
                              ? 'text-white'
                              : 'text-white/82 hover:text-white'
                            : active || isOpen
                            ? 'text-[#071A33]'
                            : 'text-neutral-600 hover:text-[#071A33]'
                        }`}
                      >
                        <span>{item.label}</span>
                        {hasMenu && (
                          <ChevronDown
                            className={`w-3.5 h-3.5 transition-transform duration-150 ${
                              isOpen ? 'rotate-180' : ''
                            } ${isOverlayHero ? 'text-white/70' : 'text-neutral-400'}`}
                          />
                        )}
                        <span
                          aria-hidden="true"
                          className={`absolute inset-x-0 bottom-0 h-[2px] transition-opacity duration-150 ${
                            isOverlayHero ? 'bg-sky-300' : 'bg-[#1447A6]'
                          } ${active || isOpen ? 'opacity-100' : 'opacity-0'}`}
                        />
                      </button>
                    </div>
                  );
                })}
          </nav>

          {/* Zone 3: Language Switcher + Single Primary Action */}
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={handleToggleLanguage}
              aria-label={isEnglish ? '切换至中文网站' : 'Switch to English Overview'}
              className={`hidden sm:inline-flex items-center gap-1 h-9 px-2.5 rounded-md text-[12px] font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150 ${
                isOverlayHero
                  ? 'text-white/85 hover:text-white hover:bg-white/[0.12]'
                  : 'text-neutral-600 hover:text-[#071A33] hover:bg-neutral-100'
              }`}
            >
              <Globe className="w-3.5 h-3.5" />
              <span>{isEnglish ? '中文' : 'EN'}</span>
            </button>

            <button
              type="button"
              aria-current={activePage === 'contact' ? 'page' : undefined}
              onClick={() => (isEnglish ? handleEnAnchor('en-contact') : go('contact'))}
              className={`hidden sm:inline-flex items-center justify-center h-9 px-4 rounded-md text-[13px] font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150 ${
                activePage === 'contact'
                  ? 'bg-[#1447A6] text-white'
                  : isOverlayHero
                  ? 'bg-white text-[#071A33] hover:bg-neutral-100'
                  : 'bg-[#071A33] text-white hover:bg-[#1447A6]'
              }`}
            >
              {isEnglish ? 'Contact Us' : '联系我们'}
            </button>

            <button
              type="button"
              onClick={() => {
                setOpenDropdown(null);
                setMobileOpen((prev) => !prev);
              }}
              aria-label={
                isEnglish
                  ? mobileOpen
                    ? 'Close menu'
                    : 'Open menu'
                  : mobileOpen
                  ? '关闭导航菜单'
                  : '打开导航菜单'
              }
              aria-expanded={mobileOpen}
              className={`lg:hidden inline-flex items-center justify-center w-10 h-10 -mr-1.5 rounded-md cursor-pointer transition-colors ${
                isOverlayHero
                  ? 'text-white hover:bg-white/15'
                  : 'text-[#071A33] hover:bg-neutral-100'
              }`}
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Desktop Architectural Mega-Dropdown Panel */}
      {activeMenuConfig && activeMenuConfig.children && (
        <div
          onMouseEnter={clearCloseTimer}
          onMouseLeave={handleScheduleClose}
          className="hidden lg:block w-full bg-white border-b border-black/[0.08] shadow-[0_12px_28px_rgba(7,26,51,0.07)]"
        >
          <div className="max-w-[1280px] mx-auto px-4 py-7 grid grid-cols-12 gap-8 items-start">
            {/* Left Channel Overview */}
            <div className="col-span-4 pr-6 border-r border-black/[0.08] space-y-3">
              <div className="flex items-center gap-2">
                <span className="w-4 h-[2px] bg-[#1447A6] shrink-0" aria-hidden="true" />
                <span className="text-xs font-medium text-[#1447A6]">栏目直达</span>
              </div>
              <div className="font-display text-2xl font-medium text-[#071A33]">
                {activeMenuConfig.overviewTitle ?? activeMenuConfig.label}
              </div>
              {activeMenuConfig.overviewDesc && (
                <p className="text-[13px] leading-relaxed text-neutral-600">
                  {activeMenuConfig.overviewDesc}
                </p>
              )}
              <button
                type="button"
                onClick={() => go(activeMenuConfig.key)}
                className="inline-flex items-center gap-1 pt-1 text-[13px] font-medium text-[#071A33] hover:text-[#1447A6] cursor-pointer transition-colors"
              >
                进入{activeMenuConfig.label}总览
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Right Clean Hairline Sub-Link Grid */}
            <div className="col-span-8 grid grid-cols-2 gap-x-8 gap-y-1">
              {activeMenuConfig.children.map((sub) => (
                <button
                  key={sub.label}
                  type="button"
                  onClick={() => go(sub.page, sub.query)}
                  className="group py-3 px-3 -mx-3 rounded-md hover:bg-[#F8FAFC] border-b border-black/[0.06] text-left flex items-start justify-between gap-3 cursor-pointer transition-colors duration-150"
                >
                  <div className="space-y-0.5 min-w-0">
                    <div className="text-[14px] font-medium text-[#071A33] group-hover:text-[#1447A6] transition-colors leading-snug">
                      {sub.label}
                    </div>
                    <div className="text-xs text-neutral-500 leading-snug truncate">
                      {sub.desc}
                    </div>
                  </div>
                  <ArrowRight className="w-3.5 h-3.5 text-neutral-300 group-hover:text-[#1447A6] group-hover:translate-x-0.5 shrink-0 mt-1 transition-all" />
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Mobile Architectural Drawer with Dimming Backdrop & Expandable Sub-Menus */}
      {mobileOpen && (
        <>
          <div
            aria-hidden="true"
            onClick={() => setMobileOpen(false)}
            className="lg:hidden fixed inset-0 top-14 bg-[#071A33]/35 backdrop-blur-[1px] z-[-1]"
          />
          <div className="lg:hidden w-full bg-white border-b border-black/[0.1] shadow-[0_12px_28px_rgba(7,26,51,0.12)] max-h-[calc(100dvh-3.5rem)] overflow-y-auto overscroll-contain pb-[env(safe-area-inset-bottom)]">
            {isEnglish ? (
              <div lang="en" className="max-w-[1280px] mx-auto px-4 py-3 divide-y divide-black/[0.08]">
                {EN_NAV_LINKS.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleEnAnchor(item.id)}
                    className="w-full min-h-[46px] py-2.5 text-left text-[15px] font-medium text-[#071A33] hover:text-[#1447A6] flex items-center justify-between cursor-pointer"
                  >
                    <span>{item.label}</span>
                    <ArrowRight className="w-4 h-4 text-neutral-400" />
                  </button>
                ))}
                <div className="pt-4 pb-3 flex flex-col gap-2.5">
                  <button
                    type="button"
                    onClick={() => handleEnAnchor('en-contact')}
                    className="w-full h-11 rounded-md text-[14px] font-medium text-white bg-[#071A33] hover:bg-[#1447A6] cursor-pointer transition-colors"
                  >
                    Contact Us
                  </button>
                  <button
                    type="button"
                    onClick={handleToggleLanguage}
                    className="w-full h-10 rounded-md text-[13px] font-medium text-[#071A33] bg-[#F8FAFC] border border-black/[0.08] inline-flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <Globe className="w-3.5 h-3.5" />
                    <span>中文版官网</span>
                  </button>
                </div>
              </div>
            ) : (
              <div className="max-w-[1280px] mx-auto px-4 py-3 divide-y divide-black/[0.08]">
                {NAV_ITEMS.map((item) => {
                  const active = activePage === item.key;
                  const hasMenu = Boolean(item.children && item.children.length > 0);
                  const expanded = mobileExpanded === item.key;
                  return (
                    <div key={item.key} className="py-0.5">
                      <div className="flex items-center justify-between gap-2">
                        <button
                          type="button"
                          onClick={() => go(item.key)}
                          className={`flex-1 min-h-[44px] py-2.5 text-left text-[15px] font-medium cursor-pointer flex items-center ${
                            active ? 'text-[#1447A6]' : 'text-[#071A33]'
                          }`}
                        >
                          {item.label}
                        </button>
                        {hasMenu && (
                          <button
                            type="button"
                            aria-label={`展开${item.label}二级菜单`}
                            aria-expanded={expanded}
                            onClick={() =>
                              setMobileExpanded((prev) => (prev === item.key ? null : item.key))
                            }
                            className="w-11 h-11 -mr-1.5 inline-flex items-center justify-center text-neutral-500 hover:text-[#071A33] cursor-pointer"
                          >
                            <ChevronDown
                              className={`w-4 h-4 transition-transform duration-150 ${
                                expanded ? 'rotate-180' : ''
                              }`}
                            />
                          </button>
                        )}
                      </div>

                      {hasMenu && expanded && item.children && (
                        <div className="pl-3 pb-2.5 space-y-0.5 border-t border-black/[0.05] pt-1.5">
                          {item.children.map((sub) => (
                            <button
                              key={sub.label}
                              type="button"
                              onClick={() => go(sub.page, sub.query)}
                              className="w-full min-h-[42px] py-2 text-left text-[14px] text-neutral-700 hover:text-[#1447A6] flex items-center justify-between gap-2 cursor-pointer"
                            >
                              <span className="truncate">{sub.label}</span>
                              <ArrowRight className="w-3.5 h-3.5 text-neutral-400 shrink-0" />
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })}

                <div className="pt-4 pb-3 flex flex-col gap-2.5">
                  <button
                    type="button"
                    onClick={() => go('contact')}
                    className="w-full h-11 rounded-md text-[14px] font-medium text-white bg-[#071A33] hover:bg-[#1447A6] cursor-pointer transition-colors"
                  >
                    联系我们
                  </button>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => go('contact', { section: 'verify' })}
                      className="h-10 rounded-md text-[13px] font-medium text-[#071A33] bg-[#F8FAFC] border border-black/[0.08] cursor-pointer"
                    >
                      报告核验指引
                    </button>
                    <button
                      type="button"
                      onClick={() => go('en')}
                      className="h-10 rounded-md text-[13px] font-medium text-[#071A33] bg-[#F8FAFC] border border-black/[0.08] inline-flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <Globe className="w-3.5 h-3.5" />
                      <span>English</span>
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </>
      )}
    </header>
  );
};
