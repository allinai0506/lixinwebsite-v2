import React from 'react';
import { ArrowRight, Mail, Shield } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { buildPrivacyMailto, OFFICIAL_HQ_EMAIL, OFFICIAL_HQ_PHONE } from '../lib/complianceLinks';
import { navigate } from '../lib/router';

interface PrivacyPageProps {
  lang?: 'zh' | 'en';
}

const ZH_SECTIONS = [
  {
    num: '01',
    title: '适用范围与声明性质',
    paragraphs: [
      '本隐私与信息保护声明适用于上海立信资产评估有限公司（以下简称“上海立信”或“本司”）官方展示网站。本声明旨在如实说明本网站的信息处理方式及线下正式委托中的保密原则。',
      '提示：正式对外发布版本之法律条款细则以本司法律合规部门最终审定稿为准。',
    ],
  },
  {
    num: '02',
    title: '本网站的信息收集与本地处理机制',
    paragraphs: [
      '本网站当前为静态信息展示站点，不设用户注册账户、不设后台业务数据库，亦不使用广告追踪类 Cookie 采集您的跨站浏览画像。',
      '在“联系我们”页面填写评估需求预沟通表单时，所有内容仅在您的浏览器本地用于生成标准化邮件草稿（mailto 预填），本网站不会在服务器端保存、分析或向任何第三方传输您输入的项目资料。请您在通过个人邮箱客户端点击发送前，自行审阅邮件内容并避免在初次邮件中附带涉密底稿。',
    ],
  },
  {
    num: '03',
    title: '邮件沟通与正式委托中的保密原则',
    paragraphs: [
      '当您通过官方邮箱（lixin@lixin.cn）、各分支机构邮箱或电话与本司对接业务时，我们仅将您提供的联络信息与项目背景用于业务初审、利益冲突与独立性排查及服务响应。',
      '一旦进入正式项目接洽阶段，本司可按交易双方要求签署保密协议（NDA），并严格依据《中华人民共和国资产评估法》及评估档案准则管理项目底稿与客户商业秘密，未经法定授权或委托方书面许可不向无关第三方披露。',
    ],
  },
  {
    num: '04',
    title: '第三方链接与浏览器运行日志',
    paragraphs: [
      '本网站部分页面可能提供指向外部邮箱客户端、电话拨号组件或行业官方机构的链接。您点击离开本网站后，相关外部网站或客户端的数据处理规则受其自身隐私条款约束。',
      '托管服务器或网络基础设施可能出于基础安全防护与故障排查目的自动记录标准访问日志（如访问时间、请求路径与浏览器类型），不会用于商业营销目的。',
    ],
  },
  {
    num: '05',
    title: '您的权利与联络方式',
    paragraphs: [
      '如您曾通过邮件向本司提交个人联络信息，并希望查询、更正或删除相关记录，或对本声明有任何疑问，欢迎通过上海总部总机或官方邮箱联系我们核实处理。',
    ],
  },
];

const EN_SECTIONS = [
  {
    num: '01',
    title: 'Scope & Legal Notice',
    paragraphs: [
      'This Privacy & Data Protection Notice describes how Shanghai Lixin Appraisal Co., Ltd. ("Shanghai Lixin") handles information on this official corporate website and outlines our confidentiality principles for offline client engagements.',
      'Note: Final binding legal terms remain subject to formal approval by Shanghai Lixin\'s legal and compliance function.',
    ],
  },
  {
    num: '02',
    title: 'Website Data Handling & Local Processing',
    paragraphs: [
      'This site operates as an informational corporate portal. It does not require user accounts, does not maintain a backend database of visitor submissions, and does not deploy advertising or cross-site tracking cookies.',
      'When using the pre-communication inquiry form on the Chinese Contact page, entered details are processed strictly inside your browser to generate a standardized mailto email draft. No form content is transmitted to or stored on our servers. Please review drafts before sending via your email client and avoid attaching confidential client workpapers in initial correspondence.',
    ],
  },
  {
    num: '03',
    title: 'Confidentiality in Client Correspondence & Engagements',
    paragraphs: [
      'Contact details sent to our official mailbox (lixin@lixin.cn), regional offices, or switchboard are used solely for initial scoping, independence and conflict-of-interest checks, and responding to your inquiry.',
      'For formal mandates, Shanghai Lixin executes non-disclosure agreements (NDAs) upon request and safeguards engagement workpapers and client secrets under the Asset Appraisal Law of the People\'s Republic of China and applicable archive standards.',
    ],
  },
  {
    num: '04',
    title: 'External Links & Standard Hosting Logs',
    paragraphs: [
      'Links opening your email client, phone dialer, or external regulatory sites are governed by the respective third party\'s privacy practices.',
      'Hosting infrastructure may retain standard technical access logs (timestamps, requested paths, browser type) solely for operational security and reliability, not for marketing.',
    ],
  },
  {
    num: '05',
    title: 'Your Rights & Contact',
    paragraphs: [
      'To request access, correction, or deletion of personal contact details previously submitted by email, or to raise a question regarding this notice, please reach out to our Shanghai headquarters below.',
    ],
  },
];

export const PrivacyPage: React.FC<PrivacyPageProps> = ({ lang = 'zh' }) => {
  const isEn = lang === 'en';
  const sections = isEn ? EN_SECTIONS : ZH_SECTIONS;
  const mailto = buildPrivacyMailto(lang);

  return (
    <div lang={isEn ? 'en' : undefined} className="flex flex-col">
      <PageHeader
        title={isEn ? 'Privacy Policy' : '隐私政策与信息保护声明'}
        subtitle={
          isEn
            ? 'How this website handles browsing and inquiry drafts, plus our confidentiality commitments in formal valuation engagements.'
            : '如实说明本网站的本地化信息处理方式，以及上海立信在邮件接洽与正式评估委托中的商业秘密保密原则。'
        }
        currentLabel={isEn ? 'Privacy Policy' : '隐私政策'}
        stats={[
          { label: isEn ? 'Last Updated' : '更新日期', value: isEn ? 'Dec 2026' : '2026年12月' },
          {
            label: isEn ? 'Form Storage' : '表单存储方式',
            value: isEn ? 'Browser Local Only' : '仅本地生成草稿',
          },
          { label: isEn ? 'Contact Email' : '联络邮箱', value: OFFICIAL_HQ_EMAIL },
        ]}
      />

      <section className="w-full bg-white py-12 lg:py-16 border-b border-black/[0.08]">
        <div className="max-w-[1280px] mx-auto px-4 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left sticky summary / navigation */}
          <aside className="lg:col-span-4 lg:sticky lg:top-24 space-y-5">
            <div className="border border-black/[0.08] rounded-lg bg-[#F8FAFC] p-6 space-y-4">
              <div className="flex items-center gap-2 text-xs font-medium text-[#1447A6]">
                <Shield className="w-4 h-4 shrink-0" />
                <span>{isEn ? 'Core Summary' : '核心要点'}</span>
              </div>
              <p className="text-[13px] leading-relaxed text-neutral-600">
                {isEn
                  ? 'No visitor accounts, no server-side form storage, and no ad-tracking cookies. Formal engagement information is protected under statutory appraisal confidentiality.'
                  : '本网站不设后台表单存储、不收集注册账号、不使用广告追踪 Cookie；正式委托项目信息依法受资产评估执业保密义务保护。'}
              </p>
              <nav
                aria-label={isEn ? 'Policy sections' : '声明目录'}
                className="pt-3 border-t border-black/[0.08] space-y-2 text-[13px]"
              >
                {sections.map((s) => (
                  <button
                    key={s.num}
                    type="button"
                    onClick={() => {
                      const el = document.getElementById(`privacy-${s.num}`);
                      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    }}
                    className="w-full text-left flex items-baseline gap-2.5 text-neutral-600 hover:text-[#1447A6] cursor-pointer transition-colors"
                  >
                    <span className="font-display text-xs text-[#1447A6] tabular shrink-0">
                      {s.num}
                    </span>
                    <span>{s.title}</span>
                  </button>
                ))}
              </nav>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => navigate('compliance', isEn ? { lang: 'en' } : undefined)}
                className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#1447A6] hover:text-[#071A33] cursor-pointer transition-colors"
              >
                <span>{isEn ? 'View Compliance & Ethics' : '查看合规与监督通道'}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </aside>

          {/* Right article body */}
          <div className="lg:col-span-8 divide-y divide-black/[0.08]">
            {sections.map((section) => (
              <article
                key={section.num}
                id={`privacy-${section.num}`}
                className="py-7 first:pt-0 scroll-mt-24 space-y-3"
              >
                <div className="flex items-baseline gap-3">
                  <span className="font-display text-lg font-medium text-[#1447A6] tabular shrink-0">
                    {section.num}
                  </span>
                  <h2 className="font-display text-xl lg:text-2xl font-medium text-[#071A33]">
                    {section.title}
                  </h2>
                </div>
                <div className="space-y-3 pl-0 sm:pl-9">
                  {section.paragraphs.map((p, idx) => (
                    <p key={idx} className="text-[14px] leading-[1.85] text-neutral-700">
                      {p}
                    </p>
                  ))}
                </div>
              </article>
            ))}

            <div className="pt-8">
              <div className="rounded-lg border border-[#1447A6]/[0.16] border-l-[3px] border-l-[#1447A6] bg-[#F0F4FA] text-[#071A33] p-6 lg:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
                <div className="space-y-1.5">
                  <div className="font-display text-lg font-medium text-[#071A33]">
                    {isEn ? 'Shanghai Headquarters Contact' : '隐私与信息保护联络窗口'}
                  </div>
                  <p className="text-[13px] text-neutral-600 tabular">
                    {isEn
                      ? `Tel: ${OFFICIAL_HQ_PHONE} · Email: ${OFFICIAL_HQ_EMAIL}`
                      : `上海总部总机：${OFFICIAL_HQ_PHONE} · 官方邮箱：${OFFICIAL_HQ_EMAIL}`}
                  </p>
                </div>
                <a
                  href={mailto.mailtoHref}
                  className="inline-flex items-center justify-center gap-1.5 h-10 px-5 rounded-lg text-[13px] font-medium text-white bg-[#071A33] hover:bg-[#1447A6] whitespace-nowrap shrink-0 transition-colors"
                >
                  <Mail className="w-3.5 h-3.5" />
                  {isEn ? 'Email Privacy Desk' : '发送咨询邮件'}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
