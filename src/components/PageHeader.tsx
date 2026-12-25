import React from 'react';
import { ChevronRight } from 'lucide-react';
import {
  EDITORIAL_STUDY_IMAGE,
  HERO_IMAGE,
  INDUSTRIAL_TECH_IMAGE,
  MANDATES_ARCH_IMAGE,
  OUTBOUND_IMAGE,
} from '../data/lixinData';
import { navigate } from '../lib/router';
import { useHScrollFade } from '../lib/useHScrollFade';

export interface PageHeaderTab {
  id: string;
  label: string;
}

interface PageHeaderProps {
  title: string;
  subtitle: string;
  currentLabel: string;
  stats?: { label: string; value: string; href?: `tel:${string}` | `mailto:${string}` }[];
  image?: string;
  tabs?: PageHeaderTab[];
  activeTab?: string;
  onTabChange?: (tabId: string) => void;
  tabsAriaLabel?: string;
}

const DEFAULT_MEDIA: Record<string, { src: string; alt: string; position: string }> = {
  走进立信: {
    src: HERO_IMAGE,
    alt: '上海外滩建筑柱廊与陆家嘴金融区天际线',
    position: 'object-[50%_58%]',
  },
  服务领域: {
    src: INDUSTRIAL_TECH_IMAGE,
    alt: '现代科研与产业园区建筑',
    position: 'object-center',
  },
  公司业绩: {
    src: MANDATES_ARCH_IMAGE,
    alt: '金融中心蓝色时刻现代玻璃幕墙建筑群',
    position: 'object-[50%_45%]',
  },
  立信成员: {
    src: OUTBOUND_IMAGE,
    alt: '港口航运与城市金融中心全景',
    position: 'object-[50%_45%]',
  },
  新闻中心: {
    src: EDITORIAL_STUDY_IMAGE,
    alt: '上海外滩窗景前的黄铜天平与深蓝线装研究报告',
    position: 'object-[55%_55%]',
  },
  诚聘英才: {
    src: HERO_IMAGE,
    alt: '上海陆家嘴金融区办公楼宇全景',
    position: 'object-[50%_38%]',
  },
  联系我们: {
    src: INDUSTRIAL_TECH_IMAGE,
    alt: '现代办公园区环境',
    position: 'object-[50%_55%]',
  },
  隐私政策: {
    src: EDITORIAL_STUDY_IMAGE,
    alt: '上海外滩窗景前的黄铜天平与深蓝线装研究报告',
    position: 'object-[55%_55%]',
  },
  'Privacy Policy': {
    src: EDITORIAL_STUDY_IMAGE,
    alt: 'Editorial valuation desk overlooking the Bund',
    position: 'object-[55%_55%]',
  },
  合规与监督: {
    src: MANDATES_ARCH_IMAGE,
    alt: '金融中心现代建筑立面',
    position: 'object-[50%_45%]',
  },
  'Compliance & Ethics': {
    src: MANDATES_ARCH_IMAGE,
    alt: 'Modern financial district architecture',
    position: 'object-[50%_45%]',
  },
};

export const PageHeader: React.FC<PageHeaderProps> = ({
  title,
  subtitle,
  currentLabel,
  stats,
  image,
  tabs,
  activeTab,
  onTabChange,
  tabsAriaLabel,
}) => {
  const media = image
    ? { src: image, alt: title, position: 'object-center' }
    : DEFAULT_MEDIA[currentLabel] ?? DEFAULT_MEDIA['走进立信'];
  const tabsRef = useHScrollFade<HTMLDivElement>();
  const isEn = currentLabel === 'Privacy Policy' || currentLabel === 'Compliance & Ethics';

  return (
    <section className="relative pt-[84px] lg:pt-[92px] overflow-hidden bg-white border-b border-black/[0.08]">
      {/* Subtle architectural paper grid & cool marine mist */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(140deg,rgba(20,64,152,0.03)_0%,rgba(255,255,255,0.6)_46%,rgba(7,26,51,0.04)_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.38] bg-[linear-gradient(to_right,rgba(7,26,51,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(7,26,51,0.03)_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:linear-gradient(to_bottom,rgba(0,0,0,0.65),transparent)]"
      />

      <div className="relative max-w-[1280px] mx-auto px-4">
        <div
          className={`grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center ${
            tabs && tabs.length > 0 ? 'pb-7 lg:pb-8' : 'pb-8 lg:pb-10'
          }`}
        >
          {/* Left editorial masthead */}
          <div className="lg:col-span-7 flex flex-col justify-center gap-5">
            <div className="space-y-3">
              <nav
                aria-label={isEn ? 'Breadcrumb' : '面包屑导航'}
                className="flex items-center gap-1.5 text-xs text-neutral-500"
              >
                <button
                  type="button"
                  onClick={() => navigate(isEn ? 'en' : 'home')}
                  className="hover:text-[#144098] cursor-pointer transition-colors duration-150"
                >
                  {isEn ? 'English Overview' : '首页'}
                </button>
                <ChevronRight className="w-3 h-3 text-neutral-400 shrink-0" />
                <span className="text-[#071A33] font-medium">{currentLabel}</span>
              </nav>

              <div className="space-y-2.5">
                <div className="flex items-center gap-2.5">
                  <span className="lixin-rule text-accent" aria-hidden="true" />
                  <span className="text-xs font-medium tracking-widest text-accent">
                    {isEn ? 'Shanghai Lixin Appraisal' : '上海立信资产评估'}
                  </span>
                </div>
                <h1 className="font-display text-3xl lg:text-[38px] font-medium tracking-tight leading-[1.15] text-[#071A33] [text-wrap:balance]">
                  {title}
                </h1>
                <p className="text-sm lg:text-[15px] leading-7 text-neutral-600 max-w-2xl">
                  {subtitle}
                </p>
              </div>
            </div>

            {stats && stats.length > 0 && (
              <div className="grid grid-cols-2 gap-y-3 sm:flex sm:flex-wrap sm:items-stretch border-t border-black/[0.08] pt-4">
                {stats.map((item, idx) => (
                  <div
                    key={item.label}
                    className={`space-y-0.5 border-black/[0.08] ${
                      idx % 2 === 1 ? 'border-l pl-4 sm:pl-6' : 'pr-4 sm:pr-6'
                    } ${
                      idx >= 2
                        ? 'col-span-2 border-t pt-3 sm:col-span-1 sm:border-t-0 sm:pt-0 sm:border-l sm:pl-6'
                        : ''
                    } ${idx === 0 ? 'sm:border-l-0 sm:pl-0' : ''} ${
                      idx === stats.length - 1 ? 'sm:pr-0' : 'sm:pr-6'
                    }`}
                  >
                    <div className="text-xs text-neutral-600 leading-tight">{item.label}</div>
                    <div className="font-display text-[16px] sm:text-[17px] lg:text-lg font-medium text-[#071A33] tabular leading-tight [overflow-wrap:anywhere]">
                      {item.href ? (
                        <a href={item.href} className="text-accent underline decoration-accent/30 underline-offset-4 hover:decoration-current">
                          {item.value}
                        </a>
                      ) : item.value}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Right crisp architectural photo frame */}
          <div className="lg:col-span-5 hidden sm:block">
            <div className="relative w-full h-[172px] lg:h-[224px] overflow-hidden rounded-lg border border-black/[0.08] bg-[#071A33]">
              <img
                src={media.src}
                alt={media.alt}
                referrerPolicy="no-referrer"
                className={`absolute inset-0 w-full h-full object-cover ${media.position}`}
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-tr from-[#071A33]/35 via-transparent to-white/10"
              />
            </div>
          </div>
        </div>

        {/* Optional docked Big-Four underline sub-navigation */}
        {tabs && tabs.length > 0 && onTabChange && (
          <div
            role="tablist"
            aria-label={tabsAriaLabel ?? `${currentLabel}子栏目`}
            ref={tabsRef}
            className="flex items-center gap-6 lg:gap-8 overflow-x-auto no-scrollbar border-t border-black/[0.08] -mx-4 px-4 sm:mx-0 sm:px-0"
          >
            {tabs.map((item) => {
              const active = item.id === activeTab;
              return (
                <button
                  key={item.id}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => onTabChange(item.id)}
                  className={`relative py-3.5 text-[13px] lg:text-[14px] font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150 ${
                    active ? 'text-[#071A33]' : 'text-neutral-500 hover:text-[#071A33]'
                  }`}
                >
                  {item.label}
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 bottom-0 h-[2px] transition-opacity duration-150 ${
                      active ? 'bg-[#144098] opacity-100' : 'bg-[#144098] opacity-0'
                    }`}
                  />
                </button>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};
