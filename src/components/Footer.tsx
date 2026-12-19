import React from 'react';
import { ArrowRight } from 'lucide-react';
import { LOGO_IMAGE, PRACTICE_AREAS } from '../data/lixinData';
import { navigate, RouteKey } from '../lib/router';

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
  { label: '报告防伪与备案核验', key: 'contact', query: { section: 'verify' } },
  { label: '诚聘英才', key: 'careers' },
];

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#071A33] text-slate-300 border-t-2 border-t-[#1447A6] mt-auto pb-[env(safe-area-inset-bottom)]">
      <div className="max-w-[1280px] mx-auto px-4">
        {/* Top Tier: Firm Lockup & Mandate CTA */}
        <div className="py-10 lg:py-12 flex flex-col lg:flex-row lg:items-center justify-between gap-6 border-b border-white/[0.12]">
          <div className="space-y-2 max-w-2xl">
            <button
              type="button"
              onClick={() => navigate('home')}
              aria-label="上海立信资产评估有限公司 · 返回首页"
              className="inline-flex items-center rounded-[4px] bg-white px-2.5 py-1.5 cursor-pointer transition-opacity hover:opacity-90"
            >
              <img
                src={LOGO_IMAGE}
                alt="上海立信资产评估有限公司"
                className="h-7 w-auto"
              />
            </button>
            <div className="font-display text-lg lg:text-xl font-medium tracking-tight text-white">
              上海立信资产评估有限公司
            </div>
            <p className="text-[13px] leading-relaxed text-slate-300">
              承袭1927年潘序伦博士“立信”品牌，全国首批证券期货评估资质机构、国际评估准则理事会（IVSC）成员、全国文明单位。
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 self-start lg:self-auto shrink-0">
            <button
              type="button"
              onClick={() => navigate('contact', { section: 'verify' })}
              className="inline-flex items-center gap-1.5 h-10 px-4 rounded-lg text-[13px] font-medium text-white bg-white/[0.08] border border-white/[0.2] hover:bg-white/[0.16] whitespace-nowrap cursor-pointer transition-colors"
            >
              报告防伪核验说明
            </button>
            <button
              type="button"
              onClick={() => navigate('contact')}
              className="inline-flex items-center gap-1.5 h-10 px-5 rounded-lg text-[13px] font-medium text-[#071A33] bg-white hover:bg-neutral-100 whitespace-nowrap cursor-pointer transition-colors"
            >
              发起评估委托咨询
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Middle Tier: Structured 4-Column Corporate Sitemap */}
        <div className="py-10 lg:py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10 border-b border-white/[0.12]">
          <div className="lg:col-span-2 space-y-3">
            <div className="text-xs font-medium tracking-wide text-white pb-2 border-b border-white/[0.14]">
              走进立信
            </div>
            <ul className="space-y-2.5 text-[13px]">
              {ABOUT_LINKS.map((item) => (
                <li key={item.label}>
                  <button
                    type="button"
                    onClick={() => navigate(item.key, item.query)}
                    className="text-slate-300 hover:text-white transition-colors cursor-pointer text-left"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-4 space-y-3">
            <div className="text-xs font-medium tracking-wide text-white pb-2 border-b border-white/[0.14]">
              专业服务领域
            </div>
            <ul className="space-y-2.5 text-[13px]">
              {PRACTICE_AREAS.map((area) => (
                <li key={area.id}>
                  <button
                    type="button"
                    onClick={() => navigate('practices', { id: area.id })}
                    className="text-slate-300 hover:text-white transition-colors cursor-pointer text-left"
                  >
                    {area.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2 space-y-3">
            <div className="text-xs font-medium tracking-wide text-white pb-2 border-b border-white/[0.14]">
              机构与洞察
            </div>
            <ul className="space-y-2.5 text-[13px]">
              {FIRM_LINKS.map((item) => (
                <li key={item.label}>
                  <button
                    type="button"
                    onClick={() => navigate(item.key, item.query)}
                    className="text-slate-300 hover:text-white transition-colors cursor-pointer text-left"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-4 space-y-3">
            <div className="text-xs font-medium tracking-wide text-white pb-2 border-b border-white/[0.14]">
              上海总部与全国网络
            </div>
            <div className="space-y-2 text-[13px] leading-relaxed text-slate-300">
              <div>上海市浦东新区沈家弄路738号8楼（邮编 200135）</div>
              <div className="tabular">总机：+86-21-68877288</div>
              <div className="tabular">传真：+86-21-68877020</div>
              <div>邮箱：lixin@lixin.cn</div>
              <div className="pt-2 text-xs text-slate-400">
                全国分支：北京分公司 · 央企事业部 · 深圳 · 江苏 · 江苏办事处 · 湖北 · 宁波立信
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Tier: Legal & Motto Sign-off */}
        <div className="py-6 flex flex-col md:flex-row md:items-center justify-between gap-3 text-xs text-slate-400">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <span>© 1996-2026 上海立信资产评估有限公司 版权所有</span>
            <span aria-hidden="true" className="hidden sm:inline text-white/20">
              |
            </span>
            <span>独立 · 客观 · 公正</span>
          </div>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 tabular">
            <span>沪ICP备17038392号-1</span>
            <span>沪公网安备 31011502005992号</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
