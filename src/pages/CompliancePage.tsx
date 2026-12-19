import React, { useState } from 'react';
import { ArrowRight, Check, Copy, Mail, ShieldCheck } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import {
  buildComplianceMailto,
  OFFICIAL_HQ_EMAIL,
  OFFICIAL_HQ_FAX,
  OFFICIAL_HQ_PHONE,
} from '../lib/complianceLinks';
import { navigate } from '../lib/router';

interface CompliancePageProps {
  lang?: 'zh' | 'en';
}

const ZH_PILLARS = [
  {
    num: '01',
    title: '独立性与利益冲突排查',
    desc: '承接并购重组、国资交易、涉讼司法鉴证及重大财报估值项目前，严格执行与交易各方的关联关系排查及独立性声明签署。',
  },
  {
    num: '02',
    title: 'ISO9001 三级质量复核体系',
    desc: '落实项目经理初核、部门负责人复核与总部质量控制部终审的三级复核机制，经受证券监管问询与司法质证检验。',
  },
  {
    num: '03',
    title: '执业道德与廉洁从业准则',
    desc: '秉持潘序伦博士“信以立志、信以守身、信以处事、信以待人”理念，严禁违规许诺评估结果、不当利益输送及泄露客户商业秘密。',
  },
  {
    num: '04',
    title: '报告真伪与签字效力复核',
    desc: '委托方、券商、银行、国资监管部门及人民法院可通过总部总机与官方邮箱对正式报告文号及签字资产评估师（CPV）印章进行人工复核。',
  },
];

const EN_PILLARS = [
  {
    num: '01',
    title: 'Independence & Conflict Checks',
    desc: 'Before accepting M&A, state-owned asset, litigation, or financial-reporting mandates, engagement teams complete mandatory conflict-of-interest checks and independence declarations.',
  },
  {
    num: '02',
    title: 'Three-Tier Quality Review',
    desc: 'Grounded in our ISO9001 quality management system, deliverables pass project-manager review, department review, and headquarters quality control sign-off.',
  },
  {
    num: '03',
    title: 'Professional Ethics & Integrity',
    desc: 'Guided by Dr. Pan Xulun\'s founding principle of integrity, we prohibit predetermined valuation outcomes, improper inducements, and unauthorized disclosure of client information.',
  },
  {
    num: '04',
    title: 'Report Authenticity Verification',
    desc: 'Clients, sponsors, banks, regulators, and courts may verify issued report numbers and signing CPV credentials directly through Shanghai headquarters.',
  },
];

const ZH_CHANNELS = [
  {
    scope: '执业质量、报告核验与合规监督反馈',
    detail: '请在邮件标题注明“【执业合规与监督反馈】”，并简述涉及项目或报告文号（如适用）。',
  },
  {
    scope: '利益冲突与独立性问询',
    detail: '拟委托方或中介机构可在项目立项前向总部反馈关联方情况，以便启动排查程序。',
  },
  {
    scope: '行业主管部门外部监督参考',
    detail: '依据《资产评估法》规定，资产评估执业活动亦受财政部门及中国资产评估协会、地方资产评估协会行业自律监督。',
  },
];

const EN_CHANNELS = [
  {
    scope: 'Quality Review, Report Verification & Conduct Feedback',
    detail: 'Please include "[Compliance & Ethics Feedback]" in the subject line and cite the relevant report or project reference where applicable.',
  },
  {
    scope: 'Independence & Conflict Inquiries',
    detail: 'Prospective clients and advisors may submit related-party details prior to mandate acceptance to initiate conflict clearance.',
  },
  {
    scope: 'External Statutory Oversight',
    detail: 'Under China\'s Asset Appraisal Law, appraisal practices are also subject to supervision by financial authorities, CAS, and local appraisal associations.',
  },
];

export const CompliancePage: React.FC<CompliancePageProps> = ({ lang = 'zh' }) => {
  const isEn = lang === 'en';
  const [copied, setCopied] = useState(false);

  const pillars = isEn ? EN_PILLARS : ZH_PILLARS;
  const channels = isEn ? EN_CHANNELS : ZH_CHANNELS;
  const feedback = buildComplianceMailto(lang);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(`${feedback.subject}\n\n${feedback.body}`);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div lang={isEn ? 'en' : undefined} className="flex flex-col">
      <PageHeader
        title={isEn ? 'Compliance, Ethics & Supervision' : '合规与监督通道'}
        subtitle={
          isEn
            ? 'Our commitment to independent, objective, and impartial valuation practice, quality governance, and transparent stakeholder feedback channels.'
            : '恪守“独立 · 客观 · 公正”执业准则，公开质量控制、利益冲突排查与合规监督渠道。'
        }
        currentLabel={isEn ? 'Compliance & Ethics' : '合规与监督'}
        stats={[
          {
            label: isEn ? 'Core Principle' : '执业宗旨',
            value: isEn ? 'Independent · Objective · Impartial' : '独立 · 客观 · 公正',
          },
          {
            label: isEn ? 'SASAC Quality Rank' : '国资质量评价',
            value: isEn ? 'No. 1 (2021–2023)' : '2021–2023连续榜首',
          },
          {
            label: isEn ? 'Institutional Honor' : '精神文明荣誉',
            value: isEn ? 'National Civilized Unit' : '2025全国文明单位',
          },
        ]}
      />

      {/* Band 1: Four Governance Pillars */}
      <section className="w-full bg-white py-12 lg:py-16 border-b border-black/[0.08]">
        <div className="max-w-[1280px] mx-auto px-4 space-y-8">
          <div className="space-y-2 pb-4 border-b border-black/[0.08]">
            <div className="flex items-center gap-2">
              <span className="w-5 h-[2px] bg-[#1447A6] shrink-0" aria-hidden="true" />
              <span className="text-xs font-medium tracking-wide text-[#1447A6]">
                {isEn ? 'Governance Framework' : '执业治理底线'}
              </span>
            </div>
            <h2 className="font-display text-2xl lg:text-[28px] font-medium text-[#071A33]">
              {isEn
                ? 'Four Pillars of Quality & Independence'
                : '质量控制与执业独立性保障机制'}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 border-t border-l border-black/[0.08] rounded-lg overflow-hidden bg-white">
            {pillars.map((item) => (
              <div
                key={item.num}
                className="border-r border-b border-black/[0.08] p-6 lg:p-7 space-y-2.5"
              >
                <div className="flex items-baseline gap-3">
                  <span className="font-display text-lg font-medium text-[#1447A6] tabular shrink-0">
                    {item.num}
                  </span>
                  <h3 className="font-display text-lg font-medium text-[#071A33]">
                    {item.title}
                  </h3>
                </div>
                <p className="text-[14px] leading-relaxed text-neutral-600 pl-0 sm:pl-9">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Band 2: Official Supervision & Feedback Channel */}
      <section className="w-full bg-[#F5F6F8] py-12 lg:py-16 border-b border-black/[0.08]">
        <div className="max-w-[1280px] mx-auto px-4 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 space-y-5">
            <div className="rounded-lg border border-[#1447A6]/[0.16] border-t-[3px] border-t-[#1447A6] bg-white text-[#071A33] p-6 lg:p-8 space-y-4">
              <div className="flex items-center gap-2 text-xs font-medium text-[#1447A6]">
                <ShieldCheck className="w-4 h-4 shrink-0" />
                <span>{isEn ? 'Headquarters Desk' : '总部监督与复核联络'}</span>
              </div>
              <h2 className="font-display text-2xl font-medium leading-snug text-[#071A33]">
                {isEn ? 'Submit Compliance Feedback' : '执业合规与监督反馈'}
              </h2>
              <p className="text-[13px] leading-relaxed text-neutral-600">
                {isEn
                  ? 'A dedicated standalone disciplinary hotline/mailbox has not been separately published in our 2026 corporate brochure. Until then, please direct compliance, ethics, or report-authenticity inquiries to Shanghai headquarters below.'
                  : '注：本司暂未于公开宣传册中另行刊登独立纪检举报专线或专用邮箱；专设通道公示前，执业质量、职业道德及报告核验反馈均可通过上海总部官方电话与邮箱直达质量与合规对接部门。'}
              </p>

              <dl className="pt-3 border-t border-black/[0.08] space-y-2 text-[13px] text-neutral-700 tabular">
                <div>
                  {isEn ? 'Tel: ' : '总机：'}
                  <a
                    href={`tel:${OFFICIAL_HQ_PHONE.replace(/[^+\d]/g, '')}`}
                    className="text-[#071A33] hover:text-[#1447A6] underline-offset-2 hover:underline"
                  >
                    {OFFICIAL_HQ_PHONE}
                  </a>
                </div>
                <div>
                  {isEn ? 'Fax: ' : '传真：'}
                  {OFFICIAL_HQ_FAX}
                </div>
                <div>
                  {isEn ? 'Email: ' : '邮箱：'}
                  <a
                    href={`mailto:${OFFICIAL_HQ_EMAIL}`}
                    className="text-[#071A33] hover:text-[#1447A6] underline-offset-2 hover:underline"
                  >
                    {OFFICIAL_HQ_EMAIL}
                  </a>
                </div>
              </dl>

              <div className="pt-2 flex flex-wrap items-center gap-2.5">
                <a
                  href={feedback.mailtoHref}
                  className="inline-flex items-center justify-center gap-1.5 h-10 px-4 rounded-lg text-[13px] font-medium text-white bg-[#071A33] hover:bg-[#1447A6] whitespace-nowrap transition-colors"
                >
                  <Mail className="w-3.5 h-3.5" />
                  {isEn ? 'Draft Feedback Email' : '打开邮箱发送反馈'}
                </a>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center justify-center gap-1.5 h-10 px-4 rounded-lg text-[13px] font-medium text-[#071A33] bg-[#F5F6F8] border border-black/[0.12] hover:border-[#1447A6] hover:text-[#1447A6] whitespace-nowrap cursor-pointer transition-colors"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-[#1447A6]" /> : <Copy className="w-3.5 h-3.5" />}
                  {copied
                    ? isEn
                      ? 'Template Copied'
                      : '已复制模板'
                    : isEn
                    ? 'Copy Template'
                    : '复制反馈模板'}
                </button>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <div className="rounded-lg border border-black/[0.08] bg-white p-6 lg:p-8 divide-y divide-black/[0.08]">
              {channels.map((item) => (
                <div key={item.scope} className="py-4 first:pt-0 last:pb-0 space-y-1.5">
                  <h3 className="text-[15px] font-medium text-[#071A33]">{item.scope}</h3>
                  <p className="text-[13px] leading-relaxed text-neutral-600">{item.detail}</p>
                </div>
              ))}
            </div>

            <div className="rounded-lg border border-black/[0.08] bg-white p-6 space-y-3">
              <div className="text-xs font-medium text-[#1447A6]">
                {isEn ? 'Feedback Email Template (Preview)' : '标准反馈邮件模板参考'}
              </div>
              <div className="text-xs font-medium text-neutral-500 pb-2 border-b border-black/[0.06]">
                {isEn ? `Subject: ${feedback.subject}` : `邮件主题：${feedback.subject}`}
              </div>
              <pre className="whitespace-pre-wrap font-sans text-[13px] leading-relaxed text-neutral-700">
                {feedback.body}
              </pre>
            </div>

            <div className="flex flex-wrap items-center gap-6 text-[13px] font-medium">
              {!isEn && (
                <button
                  type="button"
                  onClick={() => navigate('contact', { section: 'verify' })}
                  className="inline-flex items-center gap-1.5 text-[#1447A6] hover:text-[#071A33] cursor-pointer transition-colors"
                >
                  <span>前往评估报告核验指引</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              )}
              <button
                type="button"
                onClick={() => navigate('privacy', isEn ? { lang: 'en' } : undefined)}
                className="inline-flex items-center gap-1.5 text-[#1447A6] hover:text-[#071A33] cursor-pointer transition-colors"
              >
                <span>{isEn ? 'Read Privacy Policy' : '查看隐私政策声明'}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
