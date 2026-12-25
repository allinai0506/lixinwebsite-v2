import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { LOGO_IMAGE, PRACTICE_AREAS, WECHAT_QR_IMAGE } from '../data/lixinData';
import { navigate, RouteKey } from '../lib/router';
import { EN_PRACTICES } from '../lib/englishConstants';
import { QrCodeModal } from './QrCodeModal';

const ABOUT_LINKS: { label: string; key: RouteKey; query?: Record<string, string> }[] = [
  { label: '立信简介与品牌传承', key: 'about', query: { tab: 'profile' } },
  { label: '资质荣誉与行业贡献', key: 'about', query: { tab: 'credentials' } },
  { label: '组织架构与质控体系', key: 'about', query: { tab: 'governance' } },
  { label: '按专业线检索专家', key: 'about', query: { tab: 'team' } },
];

const FIRM_LINKS: { label: string; key: RouteKey; query?: Record<string, string> }[] = [
  { label: '公司业绩与客户', key: 'mandates' },
  { label: '立信成员网络', key: 'members' },
  { label: '新闻中心与洞察', key: 'insights' },
  { label: '准则研究与课题', key: 'insights', query: { category: 'research' } },
  { label: '报告核验指引', key: 'contact', query: { section: 'verify' } },
  { label: '诚聘英才', key: 'careers' },
  { label: 'English site', key: 'en' },
];

interface FooterProps {
  activePage?: RouteKey;
  isEnglish?: boolean;
}

function scrollToEnSection(id: string) {
  const el = document.getElementById(id);
  if (el) {
    el.scrollIntoView({ block: 'start' });
  }
}

export const Footer: React.FC<FooterProps> = ({ activePage, isEnglish: isEnglishProp }) => {
  const [qrOpen, setQrOpen] = useState(false);
  const isEnglish = isEnglishProp ?? activePage === 'en';

  const handleEnAnchor = (id: string) => {
    if (activePage === 'en') {
      scrollToEnSection(id);
    } else {
      navigate('en');
      window.setTimeout(() => scrollToEnSection(id), 120);
    }
  };

  if (isEnglish) {
    return (
      <footer
        lang="en"
        className="bg-[#F4F7FB] text-slate-600 border-t-2 border-t-[#144098] mt-auto pb-[env(safe-area-inset-bottom)]"
      >
        <div className="max-w-[1280px] mx-auto px-4">
          {/* Top Tier */}
          <div className="py-10 lg:py-12 flex flex-col lg:flex-row lg:items-center justify-between gap-6 border-b border-slate-200/90">
            <div className="space-y-2 max-w-2xl">
              <button
                type="button"
                onClick={() =>
                  activePage === 'en'
                    ? window.scrollTo({ top: 0, behavior: 'smooth' })
                    : navigate('en')
                }
                aria-label="Shanghai Lixin Appraisal Co., Ltd. · Back to top"
                className="inline-flex items-center cursor-pointer transition-opacity hover:opacity-85"
              >
                <img
                  src={LOGO_IMAGE}
                  alt="Shanghai Lixin Appraisal Co., Ltd."
                  className="h-8 w-auto block"
                />
              </button>
              <div className="font-display text-lg lg:text-xl font-medium tracking-tight text-[#071A33]">
                Shanghai Lixin Appraisal Co., Ltd.
              </div>
              <p className="text-[13px] leading-relaxed text-slate-600">
                Founded in Shanghai in 1996, Lixin was among the first firms in China to qualify
                for securities and futures appraisal work. Lixin joined the International Valuation
                Standards Council in 2025.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2 self-start lg:self-auto shrink-0">
              <button
                type="button"
                onClick={() => navigate('home')}
                className="inline-flex items-center gap-1.5 h-10 px-4 rounded-lg text-[13px] font-medium text-[#071A33] bg-white border border-slate-300 hover:border-[#144098] hover:text-[#144098] whitespace-nowrap cursor-pointer transition-colors"
              >
                Chinese Portal
              </button>
              <a
                href={`mailto:lixin@lixin.cn?subject=${encodeURIComponent(
                  'International Valuation Inquiry — Shanghai Lixin Appraisal',
                )}`}
                className="inline-flex items-center gap-1.5 h-10 px-5 rounded-lg text-[13px] font-medium text-white bg-[#144098] hover:bg-[#0E3074] whitespace-nowrap transition-colors"
              >
                Email Inquiry
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Middle Tier */}
          <div className="py-8 lg:py-12 grid grid-cols-2 lg:grid-cols-12 gap-6 lg:gap-10 border-b border-slate-200/90">
            <div className="lg:col-span-2 space-y-3">
              <div className="text-xs font-medium tracking-wide text-[#071A33] pb-2 border-b border-slate-200">
                Overview
              </div>
              <ul className="space-y-2.5 text-[13px]">
                {[
                  { label: 'Firm overview', id: 'en-overview' },
                  { label: 'Selected clients', id: 'en-clients' },
                  { label: 'International projects', id: 'en-credentials' },
                  { label: 'Quality assurance', id: 'en-quality' },
                  { label: 'Our professionals', id: 'en-team' },
                  { label: 'Our heritage', id: 'en-heritage' },
                  { label: 'Contact HQ', id: 'en-contact' },
                ].map((item) => (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => handleEnAnchor(item.id)}
                      className="text-slate-600 hover:text-[#144098] transition-colors cursor-pointer text-left"
                    >
                      {item.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div className="max-sm:row-start-2 col-span-2 sm:col-span-1 lg:col-span-4 space-y-3">
              <div className="text-xs font-medium tracking-wide text-[#071A33] pb-2 border-b border-slate-200">
                Services
              </div>
              <ul className="space-y-2.5 text-[13px]">
                {EN_PRACTICES.map(({ title, id }) => (
                  <li key={title}>
                    <button
                      type="button"
                      onClick={() => handleEnAnchor(`en-${id}`)}
                      className="text-slate-600 hover:text-[#144098] transition-colors cursor-pointer text-left"
                    >
                      {title}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-2 space-y-3">
              <div className="text-xs font-medium tracking-wide text-[#071A33] pb-2 border-b border-slate-200">
                Chinese Portal
              </div>
              <ul className="space-y-2.5 text-[13px]">
                {[
                  { label: 'Home (Chinese)', key: 'home' as RouteKey, query: undefined },
                  { label: 'Leadership & Team', key: 'about' as RouteKey, query: { tab: 'team' } },
                  { label: 'Track Record', key: 'mandates' as RouteKey, query: undefined },
                  { label: 'Member Network', key: 'members' as RouteKey, query: undefined },
                  { label: 'News & Insights', key: 'insights' as RouteKey, query: undefined },
                  { label: 'Careers', key: 'careers' as RouteKey, query: undefined },
                ].map((item) => (
                  <li key={item.label}>
                    <button
                      type="button"
                      onClick={() => navigate(item.key, item.query)}
                      className="text-slate-600 hover:text-[#144098] transition-colors cursor-pointer text-left"
                    >
                      {item.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1 lg:col-span-4 space-y-3">
              <div className="text-xs font-medium tracking-wide text-[#071A33] pb-2 border-b border-slate-200">
                Shanghai Headquarters
              </div>
              <div className="space-y-2 text-[13px] leading-relaxed text-slate-600">
                <div>8F, 738 Shenjianong Road, Pudong New Area, Shanghai 200135, P.R. China</div>
                <div className="tabular">
                  Tel:{' '}
                  <a
                    href="tel:+862168877288"
                    className="hover:text-[#144098] underline-offset-2 hover:underline transition-colors"
                  >
                    +86-21-68877288
                  </a>
                </div>
                <div className="tabular">Fax: +86-21-68877020</div>
                <div>
                  Email:{' '}
                  <a
                    href="mailto:lixin@lixin.cn"
                    className="hover:text-[#144098] underline-offset-2 hover:underline transition-colors"
                  >
                    lixin@lixin.cn
                  </a>
                </div>
                <div className="pt-2 text-xs text-slate-500">
                  Offices: Beijing · SOE Division · Shenzhen · Jiangsu · Nanjing Office · Hubei ·
                  Ningbo Lixin
                </div>
                <div className="pt-3 flex items-center gap-3.5">
                  <button
                    type="button"
                    onClick={() => setQrOpen(true)}
                    aria-label="Enlarge Shanghai Lixin Official QR Code"
                    className="w-[74px] h-[74px] p-1 rounded-md bg-white border border-slate-200 shrink-0 cursor-pointer hover:border-[#144098]/50 transition-colors"
                  >
                    <img
                      src={WECHAT_QR_IMAGE}
                      alt="Shanghai Lixin Official QR Code"
                      className="w-full h-full object-contain block"
                    />
                  </button>
                  <div className="space-y-0.5 text-xs leading-snug">
                    <div className="font-medium text-[#071A33]">Official QR Code</div>
                    <div className="text-slate-500">Scan via WeChat</div>
                    <button
                      type="button"
                      onClick={() => setQrOpen(true)}
                      className="text-[#144098] hover:text-[#0E3074] underline-offset-2 hover:underline cursor-pointer transition-colors"
                    >
                      Enlarge
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Tier */}
          <div className="py-6 flex flex-col md:flex-row md:items-center justify-between gap-3 text-xs text-slate-500">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
              <span>© 1996-2026 Shanghai Lixin Appraisal Co., Ltd. All rights reserved.</span>
              <span aria-hidden="true" className="hidden sm:inline text-slate-300">
                |
              </span>
              <span>Independent · Objective · Impartial</span>
            </div>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 tabular">
              <button
                type="button"
                onClick={() => navigate('privacy', { lang: 'en' })}
                className="hover:text-[#144098] underline-offset-2 hover:underline cursor-pointer transition-colors"
              >
                Privacy Policy
              </button>
              <button
                type="button"
                onClick={() => navigate('compliance', { lang: 'en' })}
                className="hover:text-[#144098] underline-offset-2 hover:underline cursor-pointer transition-colors"
              >
                Compliance & Ethics
              </button>
              <span aria-hidden="true" className="hidden sm:inline text-slate-300">
                |
              </span>
              <span>ICP 17038392-1</span>
              <span>PSB 31011502005992</span>
            </div>
          </div>
        </div>
        <QrCodeModal open={qrOpen} onClose={() => setQrOpen(false)} lang="en" />
      </footer>
    );
  }

  return (
    <footer className="bg-[#F4F7FB] text-slate-600 border-t-2 border-t-[#144098] mt-auto pb-[env(safe-area-inset-bottom)]">
      <div className="max-w-[1280px] mx-auto px-4">
        {/* Top Tier: Firm Lockup & Mandate CTA */}
        <div className="py-10 lg:py-12 flex flex-col lg:flex-row lg:items-center justify-between gap-6 border-b border-slate-200/90">
          <div className="space-y-2 max-w-2xl">
            <button
              type="button"
              onClick={() => navigate('home')}
              aria-label="上海立信资产评估有限公司 · 返回首页"
              className="inline-flex items-center cursor-pointer transition-opacity hover:opacity-85"
            >
              <img
                src={LOGO_IMAGE}
                alt="上海立信资产评估有限公司"
                className="h-8 w-auto block"
              />
            </button>
            <div className="font-display text-lg lg:text-xl font-medium tracking-tight text-[#071A33]">
              上海立信资产评估有限公司
            </div>
            <p className="text-[13px] leading-relaxed text-slate-600 max-w-2xl">
              承袭1927年潘序伦博士“立信”品牌，<span className="whitespace-nowrap">全国首批证券期货评估资质机构；</span><br className="hidden sm:inline" /><span className="whitespace-nowrap">国际评估准则理事会（IVSC）成员、</span><span className="whitespace-nowrap">全国文明单位。</span>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 self-start lg:self-auto shrink-0">
            <button
              type="button"
              onClick={() => navigate('contact', { section: 'verify' })}
              className="inline-flex items-center gap-1.5 h-10 px-4 rounded-lg text-[13px] font-medium text-[#071A33] bg-white border border-slate-300 hover:border-[#144098] hover:text-[#144098] whitespace-nowrap cursor-pointer transition-colors"
            >
              报告核验指引
            </button>
            <button
              type="button"
              onClick={() => navigate('contact')}
              className="inline-flex items-center gap-1.5 h-10 px-5 rounded-lg text-[13px] font-medium text-white bg-[#144098] hover:bg-[#0E3074] whitespace-nowrap cursor-pointer transition-colors"
            >
              联系评估团队
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Middle Tier: Structured 4-Column Corporate Sitemap */}
        <div className="py-7 lg:py-12 grid grid-cols-2 lg:grid-cols-12 gap-x-4 gap-y-6 lg:gap-10 border-b border-slate-200/90">
          <div className="lg:col-span-2 space-y-3">
            <div className="text-xs font-medium tracking-wide text-[#071A33] pb-2 border-b border-slate-200">
              走进立信
            </div>
            <ul className="space-y-2.5 text-[13px]">
              {ABOUT_LINKS.map((item) => (
                <li key={item.label}>
                  <button
                    type="button"
                    onClick={() => navigate(item.key, item.query)}
                    className="text-slate-600 hover:text-[#144098] transition-colors cursor-pointer text-left"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="max-sm:row-start-2 col-span-2 sm:col-span-1 lg:col-span-4 space-y-3">
            <div className="text-xs font-medium tracking-wide text-[#071A33] pb-2 border-b border-slate-200">
              专业服务领域
            </div>
            <ul className="grid grid-cols-2 gap-3 sm:block sm:space-y-2.5 text-[13px]">
              {PRACTICE_AREAS.map((area) => (
                <li key={area.id}>
                  <button
                    type="button"
                    onClick={() => navigate('practices', { id: area.id })}
                    className="text-slate-600 hover:text-[#144098] transition-colors cursor-pointer text-left"
                  >
                    {area.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2 space-y-3">
            <div className="text-xs font-medium tracking-wide text-[#071A33] pb-2 border-b border-slate-200">
              机构与洞察
            </div>
            <ul className="space-y-2.5 text-[13px]">
              {FIRM_LINKS.map((item) => (
                <li key={item.label}>
                  <button
                    type="button"
                    onClick={() => navigate(item.key, item.query)}
                    className="text-slate-600 hover:text-[#144098] transition-colors cursor-pointer text-left"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-2 sm:col-span-1 lg:col-span-4 space-y-3">
            <div className="text-xs font-medium tracking-wide text-[#071A33] pb-2 border-b border-slate-200">
              上海总部与全国网络
            </div>
            <div className="space-y-2 text-[13px] leading-relaxed text-slate-600">
              <div>上海市浦东新区沈家弄路738号8楼（邮编 200135）</div>
              <div className="tabular">
                总机：
                <a
                  href="tel:+862168877288"
                  className="hover:text-[#144098] underline-offset-2 hover:underline transition-colors"
                >
                  +86-21-68877288
                </a>
              </div>
              <div className="tabular">传真：+86-21-68877020</div>
              <div>
                邮箱：
                <a
                  href="mailto:lixin@lixin.cn"
                  className="hover:text-[#144098] underline-offset-2 hover:underline transition-colors"
                >
                  lixin@lixin.cn
                </a>
              </div>
              <div className="pt-2 text-xs text-slate-500">
                全国分支：<span className="whitespace-nowrap">北京分公司</span> · <span className="whitespace-nowrap">央企事业部</span> · <span className="whitespace-nowrap">深圳</span> · <span className="whitespace-nowrap">江苏</span> · <span className="whitespace-nowrap">江苏办事处</span> · <span className="whitespace-nowrap">湖北</span> · <span className="whitespace-nowrap">宁波立信</span>
              </div>
              <div className="pt-3 flex items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => setQrOpen(true)}
                  aria-label="点击放大上海立信官方二维码"
                  className="w-[74px] h-[74px] p-1 rounded-md bg-white border border-slate-200 shrink-0 cursor-pointer hover:border-[#144098]/50 transition-colors"
                >
                  <img
                    src={WECHAT_QR_IMAGE}
                    alt="上海立信资产评估有限公司官方二维码"
                    className="w-full h-full object-contain block"
                  />
                </button>
                <div className="space-y-0.5 text-xs leading-snug">
                  <div className="font-medium text-[#071A33]">官方二维码</div>
                  <div className="text-slate-500">微信扫一扫 · 关注立信评估</div>
                  <button
                    type="button"
                    onClick={() => setQrOpen(true)}
                    className="text-[#144098] hover:text-[#0E3074] underline-offset-2 hover:underline cursor-pointer transition-colors"
                  >
                    点击放大查看
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Tier: Legal & Motto Sign-off */}
        <div className="py-6 flex flex-col md:flex-row md:items-center justify-between gap-3 text-xs text-slate-500">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <span>© 1996-2026 上海立信资产评估有限公司 版权所有</span>
            <span aria-hidden="true" className="hidden sm:inline text-slate-300">
              |
            </span>
            <span>独立 · 客观 · 公正</span>
          </div>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 tabular">
            <button
              type="button"
              onClick={() => navigate('privacy')}
              className="hover:text-[#144098] underline-offset-2 hover:underline cursor-pointer transition-colors"
            >
              隐私政策
            </button>
            <button
              type="button"
              onClick={() => navigate('compliance')}
              className="hover:text-[#144098] underline-offset-2 hover:underline cursor-pointer transition-colors"
            >
              合规与监督通道
            </button>
            <span aria-hidden="true" className="hidden sm:inline text-slate-300">
              |
            </span>
            <span>沪ICP备17038392号-1</span>
            <span>沪公网安备 31011502005992号</span>
          </div>
        </div>
      </div>
      <QrCodeModal open={qrOpen} onClose={() => setQrOpen(false)} lang="zh" />
    </footer>
  );
};
