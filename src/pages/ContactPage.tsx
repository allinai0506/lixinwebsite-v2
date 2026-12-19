import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, CheckCircle2, Mail, MapPin, Phone, ShieldCheck } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { OFFICE_LOCATIONS, VERIFICATION_CONTACTS } from '../data/lixinData';

interface ContactPageProps {
  preselectedTopic?: string;
  initialSection?: string;
}

const INQUIRY_TYPES = [
  '企业价值与各类单项资产评估',
  '跨境出海与国际估值咨询',
  '数据资产、知识产权与尽职调查',
  '房地产、土地与城市更新评估',
  '矿业权与油气自然资源评估',
  '财政绩效评价与企业资信评估',
  '国资改革与司法鉴证评估',
  '评估报告防伪与合规核验咨询',
];

const ENGAGEMENT_STEPS = [
  {
    step: '01',
    title: '独立性与利益冲突排查',
    desc: '核查与交易各方、审计及中介机构间的关联关系与潜在利冲，严守独立、客观、公正执业底线。',
  },
  {
    step: '02',
    title: '需求初审与保密签署',
    desc: '对应业务部门负责人核验经济行为、评估目的与时间节点，必要时签署保密协议。',
  },
  {
    step: '03',
    title: '基准日与范围确认',
    desc: '梳理资产清查范围、适用的会计与评估准则及监管备案要求，明晰核心难点。',
  },
  {
    step: '04',
    title: '团队组建与方案报价',
    desc: '统筹行业专家、区域分支与三级质控资源，出具书面服务方案与排期计划。',
  },
];

export const ContactPage: React.FC<ContactPageProps> = ({
  preselectedTopic,
  initialSection,
}) => {
  const [orgName, setOrgName] = useState('');
  const [contactName, setContactName] = useState('');
  const [contactPhoneOrEmail, setContactPhoneOrEmail] = useState('');
  const [inquiryType, setInquiryType] = useState(INQUIRY_TYPES[0]);
  const [brief, setBrief] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const successRef = useRef<HTMLDivElement | null>(null);

  const hqOffice = OFFICE_LOCATIONS[0];

  useEffect(() => {
    if (preselectedTopic) {
      const keyword = preselectedTopic.slice(0, 4);
      const matched = INQUIRY_TYPES.find(
        (t) => t.includes(preselectedTopic) || t.includes(keyword),
      );
      if (matched) {
        setInquiryType(matched);
      } else {
        setBrief((prev) => (prev ? prev : `意向咨询领域：${preselectedTopic}`));
      }
    }
  }, [preselectedTopic]);

  useEffect(() => {
    if (initialSection === 'verify') {
      const target = document.getElementById('verify');
      if (target) {
        setTimeout(() => target.scrollIntoView({ behavior: 'smooth', block: 'start' }), 60);
      }
    }
  }, [initialSection]);

  // 提交成功后表单区块被成功卡片替换，需把视口带到成功卡片上，否则用户在窄屏下看不到任何反馈
  useEffect(() => {
    if (!submittedRef) return;
    const el = successRef.current;
    if (!el) return;
    el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    el.focus({ preventScroll: true });
  }, [submittedRef]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!orgName.trim() || !contactName.trim() || !contactPhoneOrEmail.trim()) {
      setErrorMsg('请完整填写机构名称、联系人及有效联系电话或企业邮箱。');
      return;
    }

    const contactVal = contactPhoneOrEmail.trim();
    const isValidEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contactVal);
    const isValidPhone = /^[\d\s+\-()]{7,20}$/.test(contactVal);
    if (!isValidEmail && !isValidPhone) {
      setErrorMsg('请输入正确的手机号码、座机号或电子邮箱格式。');
      return;
    }

    const refCode = `LX-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
    setSubmittedRef(refCode);
  };

  return (
    <div className="flex flex-col">
      <PageHeader
        title="联系我们"
        subtitle="发起专项评估委托或查询上海总部及全国各分支机构地址、电话与邮箱。"
        currentLabel="联系我们"
        stats={[
          { label: '上海总部', value: '+86-21-68877288' },
          { label: '企业邮箱', value: 'lixin@lixin.cn' },
          { label: '直属与分支', value: `${OFFICE_LOCATIONS.length}处联络节点` },
        ]}
      />

      {/* Band 1: Consultation Intake Spread */}
      <section className="w-full bg-white py-12 lg:py-16 border-b border-black/[0.08]">
        <div className="max-w-[1280px] mx-auto px-4 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left: Validated Commission Form */}
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-1.5 pb-4 border-b border-black/[0.08]">
              <div className="flex items-center gap-2">
                <span className="w-5 h-[2px] bg-[#1447A6] shrink-0" aria-hidden="true" />
                <span className="text-xs font-medium tracking-wide text-[#1447A6]">
                  业务委托预沟通
                </span>
              </div>
              <h2 className="font-display text-2xl lg:text-[28px] font-medium tracking-tight text-[#071A33]">
                在线提交评估需求
              </h2>
              <p className="text-[14px] leading-relaxed text-neutral-600">
                无论处于IPO筹备、并购交易前期尽调、跨境出海或国资备案阶段，均可提交初步需求。
              </p>
            </div>

            {submittedRef ? (
              <div
                ref={successRef}
                tabIndex={-1}
                className="border border-black/[0.08] rounded-lg bg-[#F8FAFC] p-6 lg:p-8 space-y-4 outline-none scroll-mt-24"
              >
                <div className="flex items-center gap-2.5 text-[#1447A6]">
                  <CheckCircle2 className="w-5 h-5 shrink-0" />
                  <h3 className="font-display text-xl font-medium text-[#071A33]">
                    委托预沟通信息已登记
                  </h3>
                </div>
                <p className="text-[14px] leading-[1.8] text-neutral-700">
                  您的咨询编号为{' '}
                  <span className="tabular font-medium text-[#071A33]">{submittedRef}</span>
                  。对应业务部门负责人将在1个工作日内与您联系，签署保密协议并展开基准日预评估沟通。
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmittedRef(null);
                    setOrgName('');
                    setContactName('');
                    setContactPhoneOrEmail('');
                    setBrief('');
                  }}
                  className="inline-flex items-center gap-1.5 h-9 px-4 rounded-lg text-[13px] font-medium text-white bg-[#071A33] hover:bg-[#1447A6] cursor-pointer transition-colors"
                >
                  提交新的评估需求
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <label htmlFor="orgName" className="block text-[13px] font-medium text-[#071A33]">
                      委托机构或企业名称 <span className="text-[#1447A6]">*</span>
                    </label>
                    <input
                      id="orgName"
                      type="text"
                      required
                      value={orgName}
                      onChange={(e) => setOrgName(e.target.value)}
                      placeholder="例：上海某某科技股份有限公司"
                      className="w-full h-11 sm:h-10 px-3 rounded-md text-[16px] sm:text-[14px] bg-white border border-black/[0.14] text-[#071A33] placeholder:text-neutral-400 focus:outline-none focus:border-[#1447A6] transition-colors"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label
                      htmlFor="contactName"
                      className="block text-[13px] font-medium text-[#071A33]"
                    >
                      联系人及职务 <span className="text-[#1447A6]">*</span>
                    </label>
                    <input
                      id="contactName"
                      type="text"
                      required
                      value={contactName}
                      onChange={(e) => setContactName(e.target.value)}
                      placeholder="例：张先生，财务总监"
                      className="w-full h-11 sm:h-10 px-3 rounded-md text-[16px] sm:text-[14px] bg-white border border-black/[0.14] text-[#071A33] placeholder:text-neutral-400 focus:outline-none focus:border-[#1447A6] transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="contactPhoneOrEmail"
                      className="block text-[13px] font-medium text-[#071A33]"
                    >
                      联系电话或企业邮箱 <span className="text-[#1447A6]">*</span>
                    </label>
                    <input
                      id="contactPhoneOrEmail"
                      type="text"
                      required
                      value={contactPhoneOrEmail}
                      onChange={(e) => setContactPhoneOrEmail(e.target.value)}
                      placeholder="手机号码或 name@company.com"
                      className="w-full h-11 sm:h-10 px-3 rounded-md text-[16px] sm:text-[14px] bg-white border border-black/[0.14] text-[#071A33] placeholder:text-neutral-400 focus:outline-none focus:border-[#1447A6] transition-colors"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label
                      htmlFor="inquiryType"
                      className="block text-[13px] font-medium text-[#071A33]"
                    >
                      评估目的与业务类别
                    </label>
                    <select
                      id="inquiryType"
                      value={inquiryType}
                      onChange={(e) => setInquiryType(e.target.value)}
                      className="w-full h-11 sm:h-10 px-3 rounded-md text-[16px] sm:text-[14px] bg-white border border-black/[0.14] text-[#071A33] focus:outline-none focus:border-[#1447A6] transition-colors"
                    >
                      {INQUIRY_TYPES.map((t) => (
                        <option key={t} value={t}>
                          {t}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="brief" className="block text-[13px] font-medium text-[#071A33]">
                    项目背景或拟定基准日（选填）
                  </label>
                  <textarea
                    id="brief"
                    rows={5}
                    value={brief}
                    onChange={(e) => setBrief(e.target.value)}
                    placeholder="请简述评估目的、涉及资产类型及预计时间节点"
                    className="w-full p-3 rounded-md text-[16px] sm:text-[14px] leading-relaxed bg-white border border-black/[0.14] text-[#071A33] placeholder:text-neutral-400 focus:outline-none focus:border-[#1447A6] transition-colors"
                  />
                </div>

                {errorMsg && (
                  <p role="alert" className="text-[13px] font-medium text-[#B91C1C]">
                    {errorMsg}
                  </p>
                )}

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-3 border-t border-black/[0.08]">
                  <span className="text-xs text-neutral-500">
                    接洽前将先开展独立性与利益冲突排查，并严格遵循资产评估行业保密规范。
                  </span>
                  <button
                    type="submit"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 h-11 sm:h-10 px-5 rounded-lg text-[14px] sm:text-[13px] font-medium text-white bg-[#071A33] hover:bg-[#1447A6] whitespace-nowrap shrink-0 cursor-pointer transition-colors"
                  >
                    提交委托意向
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* Right: HQ Direct Contact + Engagement Process */}
          <div className="lg:col-span-5 space-y-6">
            <div className="border border-black/[0.08] rounded-lg bg-[#071A33] text-white p-6 lg:p-7 space-y-5">
              <div className="space-y-1 pb-3 border-b border-white/[0.14]">
                <div className="text-xs font-medium text-sky-300">上海总部直联</div>
                <h3 className="font-display text-xl font-medium text-white">{hqOffice.name}</h3>
              </div>

              <dl className="space-y-3.5 text-[14px]">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-sky-300 mt-1 shrink-0" />
                  <div>
                    <dt className="text-xs text-slate-400">总部地址</dt>
                    <dd className="text-white mt-0.5">
                      {hqOffice.address}（邮编 {hqOffice.postcode}）
                    </dd>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-sky-300 mt-1 shrink-0" />
                  <div>
                    <dt className="text-xs text-slate-400">总机与传真</dt>
                    <dd className="text-white tabular mt-0.5">
                      {hqOffice.phone}
                      {hqOffice.fax ? ` · 传真 ${hqOffice.fax}` : ''}
                    </dd>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-sky-300 mt-1 shrink-0" />
                  <div>
                    <dt className="text-xs text-slate-400">官方邮箱</dt>
                    <dd className="text-white mt-0.5">{hqOffice.email}</dd>
                  </div>
                </div>
              </dl>
            </div>

            <div className="border border-black/[0.08] rounded-lg bg-[#F8FAFC] p-6 space-y-4">
              <h3 className="font-display text-lg font-medium text-[#071A33] pb-2 border-b border-black/[0.08]">
                委托接洽流程
              </h3>
              <div className="divide-y divide-black/[0.06]">
                {ENGAGEMENT_STEPS.map((item) => (
                  <div key={item.step} className="py-3.5 first:pt-0 last:pb-0 flex items-start gap-3.5">
                    <span className="font-display text-lg font-medium text-[#1447A6] tabular shrink-0 leading-snug">
                      {item.step}
                    </span>
                    <div className="space-y-0.5">
                      <div className="text-[14px] font-medium text-[#071A33]">{item.title}</div>
                      <p className="text-xs leading-relaxed text-neutral-600">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Band 2: Report Anti-Counterfeit Verification & Business-Line Direct Contacts */}
      <section
        id="verify"
        className="w-full bg-[#F5F6F8] py-12 lg:py-16 border-b border-black/[0.08] scroll-mt-20"
      >
        <div className="max-w-[1280px] mx-auto px-4 space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start border border-black/[0.08] rounded-lg bg-white overflow-hidden">
            <div className="lg:col-span-5 bg-[#071A33] text-white p-6 lg:p-8 space-y-4">
              <div className="flex items-center gap-2 text-xs font-medium text-sky-300">
                <ShieldCheck className="w-4 h-4 shrink-0" />
                <span>行业合规与公信力核验</span>
              </div>
              <h2 className="font-display text-2xl font-medium tracking-tight text-white leading-snug">
                评估报告防伪与备案核验说明
              </h2>
              <p className="text-[13px] leading-relaxed text-slate-300">
                供委托方、券商、商业银行、国资监管机构及人民法院核验上海立信出具的正式资产评估报告真伪与签字效力。
              </p>
              <button
                type="button"
                onClick={() => {
                  setInquiryType('评估报告防伪与合规核验咨询');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 h-10 sm:h-9 px-4 rounded-lg text-[13px] font-medium text-[#071A33] bg-white hover:bg-neutral-100 whitespace-nowrap cursor-pointer transition-colors"
              >
                发起报告核验咨询
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="lg:col-span-7 p-6 lg:p-8 divide-y divide-black/[0.08]">
              {[
                {
                  num: '01',
                  title: '核对中评协统一备案与报告编号',
                  desc: '正式报告封面及扉页均载明资产评估报告文号与行业监管备案信息，可与委托合同、评估基准日逐项比对。',
                },
                {
                  num: '02',
                  title: '查验签字资产评估师（CPV）印章',
                  desc: '核实两位以上承办资产评估师的签名、执业印章及注册编号，并确认加盖上海立信资产评估有限公司正式公章。',
                },
                {
                  num: '03',
                  title: '总部质量与档案部门直联复核',
                  desc: '如需二次核验报告真实性或补充备案证明，请致电上海总部总机 +86-21-68877288 或发送邮件至 lixin@lixin.cn（附报告文号与委托方名称）。',
                },
              ].map((step) => (
                <div key={step.num} className="py-4 first:pt-0 last:pb-0 flex items-baseline gap-4">
                  <span className="font-display text-lg font-medium text-[#1447A6] tabular shrink-0">
                    {step.num}
                  </span>
                  <div className="space-y-1">
                    <h3 className="text-[14px] font-medium text-[#071A33]">{step.title}</h3>
                    <p className="text-[13px] leading-relaxed text-neutral-600">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-3 border-b border-black/[0.08]">
              <div className="space-y-1">
                <span className="text-xs font-medium text-[#1447A6]">精准对接</span>
                <h2 className="font-display text-2xl font-medium text-[#071A33]">
                  主要业务线牵头负责人直联
                </h2>
              </div>
              <span className="text-xs text-neutral-500">支持跨区域联合进场与总部三级复核</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-black/[0.08] rounded-lg overflow-hidden bg-white">
              {VERIFICATION_CONTACTS.map((item) => (
                <div
                  key={item.line}
                  className="border-r border-b border-black/[0.08] p-5 space-y-2.5 hover:bg-[#F8FAFC] transition-colors"
                >
                  <div className="text-xs font-medium text-[#1447A6]">{item.line}</div>
                  <div className="font-display text-[16px] font-medium text-[#071A33]">
                    {item.lead}
                  </div>
                  <div className="space-y-1 text-xs text-neutral-600 pt-1 border-t border-black/[0.06]">
                    <div className="tabular">{item.phone}</div>
                    <div>{item.email}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Band 3: National Office Directory Hairline Grid */}
      <section className="w-full bg-white py-12 lg:py-16">
        <div className="max-w-[1280px] mx-auto px-4 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-4 border-b border-black/[0.08]">
            <div className="space-y-1.5">
              <div className="flex items-center gap-2">
                <span className="w-5 h-[2px] bg-[#1447A6] shrink-0" aria-hidden="true" />
                <span className="text-xs font-medium tracking-wide text-[#1447A6]">
                  全国联络网络
                </span>
              </div>
              <h2 className="font-display text-2xl lg:text-[28px] font-medium text-[#071A33]">
                上海总部及各分支机构名录
              </h2>
            </div>
            <span className="text-xs text-neutral-500 tabular">
              共 {OFFICE_LOCATIONS.length} 处直属办公机构
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 border-t border-l border-black/[0.08] rounded-lg overflow-hidden bg-white">
            {OFFICE_LOCATIONS.map((office) => (
              <div
                key={office.id}
                className="border-r border-b border-black/[0.08] p-6 space-y-3 hover:bg-[#F8FAFC] transition-colors"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2 pb-2.5 border-b border-black/[0.06]">
                  <h3 className="font-display text-[17px] font-medium text-[#071A33]">
                    {office.name}
                  </h3>
                  <span className="text-xs font-medium text-[#1447A6] shrink-0">
                    {office.type}
                    {office.contactPerson ? ` · ${office.contactPerson}` : ''}
                  </span>
                </div>

                <dl className="space-y-2 text-[13px] leading-relaxed text-neutral-700">
                  <div className="flex items-start gap-2.5">
                    <MapPin className="w-3.5 h-3.5 text-[#1447A6] mt-1 shrink-0" />
                    <dd>
                      {office.address}（邮编 {office.postcode}）
                    </dd>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <Phone className="w-3.5 h-3.5 text-[#1447A6] mt-1 shrink-0" />
                    <dd className="tabular">
                      {office.phone}
                      {office.fax ? ` · 传真 ${office.fax}` : ''}
                    </dd>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <Mail className="w-3.5 h-3.5 text-[#1447A6] mt-1 shrink-0" />
                    <dd>{office.email}</dd>
                  </div>
                </dl>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
