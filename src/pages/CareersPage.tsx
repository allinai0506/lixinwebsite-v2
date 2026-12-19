import React, { useState } from 'react';
import { ArrowRight, Check, Mail, MapPin } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import {
  CAREER_GROWTH_SYSTEM,
  CAREER_OPENINGS,
  MANDATES_ARCH_IMAGE,
} from '../data/lixinData';

export const CareersPage: React.FC = () => {
  const [selectedJobId, setSelectedJobId] = useState<string>(CAREER_OPENINGS[0].id);
  const activeJob =
    CAREER_OPENINGS.find((j) => j.id === selectedJobId) ?? CAREER_OPENINGS[0];

  return (
    <div className="flex flex-col">
      <PageHeader
        title="诚聘英才"
        subtitle="诚邀工科与经管复合背景的资深资产评估师及优秀应届毕业生加入上海与北京办公室。"
        currentLabel="诚聘英才"
        stats={[
          { label: '在招岗位', value: `${CAREER_OPENINGS.length}类核心岗位` },
          { label: '办公地点', value: '上海 / 北京' },
          { label: '晋升通道', value: '五级职业体系' },
        ]}
      />

      {/* Band 1: Open Positions Explorer */}
      <section className="w-full bg-white py-12 lg:py-16 border-b border-black/[0.08]">
        <div className="max-w-[1280px] mx-auto px-4 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Job Role List */}
          <aside className="lg:col-span-4 lg:sticky lg:top-[84px]">
            <div className="pb-3 border-b border-black/[0.12] flex items-center justify-between">
              <span className="text-xs font-medium text-[#071A33]">社会招聘与校园招聘</span>
              <span className="text-xs text-neutral-500 tabular">
                {CAREER_OPENINGS.length} 岗位
              </span>
            </div>
            <div className="divide-y divide-black/[0.08]">
              {CAREER_OPENINGS.map((job, idx) => {
                const active = job.id === activeJob.id;
                return (
                  <button
                    key={job.id}
                    type="button"
                    onClick={() => setSelectedJobId(job.id)}
                    className={`group w-full py-4 px-3 -mx-3 flex items-start justify-between gap-3 text-left cursor-pointer transition-colors ${
                      active ? 'bg-[#F8FAFC]' : 'hover:bg-[#F8FAFC]/70'
                    }`}
                  >
                    <div className="flex items-start gap-3 min-w-0">
                      <span
                        className={`text-xs font-medium tabular pt-0.5 shrink-0 ${
                          active ? 'text-[#1447A6]' : 'text-neutral-400'
                        }`}
                      >
                        {`0${idx + 1}`}
                      </span>
                      <div className="space-y-0.5 min-w-0">
                        <div
                          className={`font-display text-[16px] font-medium leading-snug ${
                            active
                              ? 'text-[#071A33]'
                              : 'text-neutral-700 group-hover:text-[#071A33]'
                          }`}
                        >
                          {job.title}
                        </div>
                        <div className="text-xs text-neutral-500">
                          {job.locations} · 招聘{job.headcount}
                        </div>
                      </div>
                    </div>
                    <ArrowRight
                      className={`w-4 h-4 shrink-0 mt-1 transition-all ${
                        active
                          ? 'text-[#1447A6]'
                          : 'text-neutral-300 group-hover:text-[#071A33] group-hover:translate-x-0.5'
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          </aside>

          {/* Right Job Dossier */}
          <div className="lg:col-span-8 border border-black/[0.08] rounded-lg overflow-hidden bg-white">
            <div className="p-6 lg:p-8 border-b border-black/[0.08] bg-[#F8FAFC] space-y-2">
              <div className="flex flex-wrap items-center gap-2 text-xs text-neutral-500">
                <span className="font-medium text-[#1447A6]">{activeJob.locations}</span>
                <span aria-hidden="true">·</span>
                <span>招聘{activeJob.headcount}</span>
              </div>
              <h2 className="font-display text-2xl lg:text-[28px] font-medium tracking-tight text-[#071A33]">
                {activeJob.title}
              </h2>
              <p className="text-[14px] leading-relaxed text-neutral-600 pt-1">
                {activeJob.summary}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-black/[0.08]">
              <div className="p-6 lg:p-7 space-y-3">
                <h3 className="text-sm font-medium text-[#071A33] pb-2 border-b border-black/[0.06]">
                  任职资格要求
                </h3>
                <div className="space-y-2.5">
                  {activeJob.qualifications.map((q) => (
                    <div
                      key={q}
                      className="flex items-start gap-2.5 text-[13px] leading-relaxed text-neutral-700"
                    >
                      <Check className="w-4 h-4 text-[#1447A6] shrink-0 mt-0.5" />
                      <span>{q}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-6 lg:p-7 space-y-3">
                <h3 className="text-sm font-medium text-[#071A33] pb-2 border-b border-black/[0.06]">
                  核心岗位职责
                </h3>
                <div className="space-y-2.5">
                  {activeJob.responsibilities.map((r) => (
                    <div
                      key={r}
                      className="flex items-start gap-2.5 text-[13px] leading-relaxed text-neutral-700"
                    >
                      <Check className="w-4 h-4 text-[#071A33] shrink-0 mt-0.5" />
                      <span>{r}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="px-6 lg:px-8 py-5 border-t border-black/[0.08] bg-[#F8FAFC] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-0.5 text-xs leading-relaxed">
                <div className="font-medium text-[#071A33]">
                  投递说明：请将简历发送至指定邮箱，并注明应聘岗位及办公地点
                </div>
                <div className="text-[#1447A6] font-medium">
                  {CAREER_GROWTH_SYSTEM.hrEmails.join(' / ')}
                </div>
              </div>
              <a
                href={`mailto:${CAREER_GROWTH_SYSTEM.hrEmails[0]}?subject=${encodeURIComponent(
                  `应聘-${activeJob.title}`,
                )}`}
                className="inline-flex items-center justify-center gap-1.5 h-10 sm:h-9 px-4 rounded-lg text-[13px] font-medium text-white bg-[#071A33] hover:bg-[#1447A6] whitespace-nowrap shrink-0 transition-colors w-full sm:w-auto"
              >
                <Mail className="w-3.5 h-3.5" />
                发送应聘邮件
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Band 2: Deep Marine Five-Tier Career Progression */}
      <section className="relative w-full bg-[#071A33] text-white py-14 lg:py-16 overflow-hidden">
        <img
          src={MANDATES_ARCH_IMAGE}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover opacity-16"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#071A33]/96 via-[#071A33]/92 to-[#071A33]/90"
        />

        <div className="relative z-10 max-w-[1280px] mx-auto px-4 space-y-8">
          <div className="space-y-1.5 pb-4 border-b border-white/[0.14]">
            <div className="flex items-center gap-2">
              <span className="w-5 h-[2px] bg-sky-400 shrink-0" aria-hidden="true" />
              <span className="text-xs font-medium tracking-wide text-sky-300">职业发展体系</span>
            </div>
            <h2 className="font-display text-2xl lg:text-[28px] font-medium tracking-tight text-white">
              五级职业晋升通道
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 border-t border-l border-white/[0.14] rounded-lg overflow-hidden">
            {CAREER_GROWTH_SYSTEM.promotionPath.map((step, i) => (
              <div
                key={step}
                className="p-5 sm:p-6 bg-white/[0.03] border-r border-b border-white/[0.14] space-y-2.5"
              >
                <div className="flex items-center justify-between text-xs text-sky-300 tabular">
                  <span>{`层级 0${i + 1}`}</span>
                  {i < CAREER_GROWTH_SYSTEM.promotionPath.length - 1 && (
                    <ArrowRight className="w-3.5 h-3.5 text-white/40 hidden lg:block" />
                  )}
                </div>
                <div className="font-display text-xl font-medium text-white">{step}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Band 3: Training Highlights & HR Contact Strip */}
      <section className="w-full bg-[#F5F6F8] py-12 lg:py-16">
        <div className="max-w-[1280px] mx-auto px-4 space-y-8">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2">
              <span className="w-5 h-[2px] bg-[#1447A6] shrink-0" aria-hidden="true" />
              <span className="text-xs font-medium tracking-wide text-[#1447A6]">培养与福利</span>
            </div>
            <h2 className="font-display text-2xl font-medium text-[#071A33]">
              持续赋能的培养机制与薪酬福利
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border-t border-l border-black/[0.08] rounded-lg overflow-hidden bg-white">
            {CAREER_GROWTH_SYSTEM.trainingHighlights.map((item, idx) => (
              <div
                key={item}
                className="border-r border-b border-black/[0.08] p-6 space-y-2"
              >
                <div className="font-display text-lg font-medium text-[#1447A6] tabular">
                  {`0${idx + 1}`}
                </div>
                <p className="text-[14px] leading-relaxed text-[#071A33]">{item}</p>
              </div>
            ))}
          </div>

          <div className="border-t border-black/[0.12] pt-6 grid grid-cols-1 md:grid-cols-3 gap-6 text-[13px]">
            <div className="space-y-1">
              <div className="text-xs text-neutral-500">招聘联系人</div>
              <div className="font-medium text-[#071A33]">{CAREER_GROWTH_SYSTEM.hrContacts}</div>
            </div>
            <div className="space-y-1">
              <div className="text-xs text-neutral-500">简历投递邮箱</div>
              <div className="font-medium text-[#1447A6]">
                {CAREER_GROWTH_SYSTEM.hrEmails.join(' / ')}
              </div>
            </div>
            <div className="space-y-1 flex items-start gap-2">
              <MapPin className="w-4 h-4 text-[#1447A6] shrink-0 mt-0.5" />
              <div>
                <div className="text-xs text-neutral-500">上海总部地址</div>
                <div className="text-[#071A33]">{CAREER_GROWTH_SYSTEM.hqAddress}</div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
