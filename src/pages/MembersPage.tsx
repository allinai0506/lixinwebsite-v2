import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, Mail, MapPin, Phone } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { GROUP_AFFILIATES, OFFICE_LOCATIONS } from '../data/lixinData';
import { navigate } from '../lib/router';
import { renderEmailLinks, renderPhoneLinks } from '../lib/contactLinks';

type MemberGroup = '全部' | '总部' | '子公司' | '分公司';

type MemberEntry = {
  id: string;
  label: string;
  group: '子公司' | '分公司' | '总部';
  name: string;
  meta: string;
  summary: string;
  leader?: string;
  address?: string;
  phone?: string;
  fax?: string;
  email?: string;
};

const ALL_MEMBERS: MemberEntry[] = [
  ...OFFICE_LOCATIONS.filter((o) => o.type === '总部').map((o) => ({
    id: o.id,
    label: o.region,
    group: '总部' as const,
    name: o.name,
    meta: [o.type, o.founded, o.contactPerson ? `联系人：${o.contactPerson}` : '']
      .filter(Boolean)
      .join(' · '),
    summary: o.highlights ?? '',
    leader: o.leaderProfile,
    address: `${o.address}（邮编 ${o.postcode}）`,
    phone: o.phone,
    fax: o.fax,
    email: o.email,
  })),
  ...GROUP_AFFILIATES.map((a, idx) => ({
    id: `sub-${idx}`,
    label: a.name
      .replace('（上海）房地产土地评估有限公司', '房地产土地评估')
      .replace('上海', '')
      .replace('有限公司', ''),
    group: '子公司' as const,
    name: a.name,
    meta: a.credentials,
    summary: a.focus,
  })),
  ...OFFICE_LOCATIONS.filter((o) => o.type !== '总部').map((o) => ({
    id: o.id,
    label: o.region,
    group: o.type === '子公司' ? ('子公司' as const) : ('分公司' as const),
    name: o.name,
    meta: [o.type, o.founded, o.contactPerson ? `联系人：${o.contactPerson}` : '']
      .filter(Boolean)
      .join(' · '),
    summary: o.highlights ?? '',
    leader: o.leaderProfile,
    address: `${o.address}（邮编 ${o.postcode}）`,
    phone: o.phone,
    fax: o.fax,
    email: o.email,
  })),
];

const MEMBER_TABS: { id: MemberGroup; label: string }[] = [
  { id: '全部', label: '全部成员' },
  { id: '总部', label: '上海总部' },
  { id: '子公司', label: '专业子公司' },
  { id: '分公司', label: '区域分支机构' },
];

const VALID_MEMBER_GROUPS = new Set<MemberGroup>(['全部', '总部', '子公司', '分公司']);

interface MembersPageProps {
  initialGroup?: string;
  initialMemberId?: string;
}

const resolveInitialGroup = (group?: string): MemberGroup =>
  group && VALID_MEMBER_GROUPS.has(group as MemberGroup) ? (group as MemberGroup) : '全部';

export const MembersPage: React.FC<MembersPageProps> = ({ initialGroup, initialMemberId }) => {
  const [groupFilter, setGroupFilter] = useState<MemberGroup>(() =>
    resolveInitialGroup(initialGroup),
  );
  const filteredMembers =
    groupFilter === '全部'
      ? ALL_MEMBERS
      : ALL_MEMBERS.filter((m) => m.group === groupFilter);

  const [selectedId, setSelectedId] = useState<string>(() => {
    if (initialMemberId && ALL_MEMBERS.some((m) => m.id === initialMemberId)) {
      return initialMemberId;
    }
    const g = resolveInitialGroup(initialGroup);
    const list = g === '全部' ? ALL_MEMBERS : ALL_MEMBERS.filter((m) => m.group === g);
    return list[0]?.id ?? ALL_MEMBERS[0].id;
  });
  const dossierRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const nextGroup = resolveInitialGroup(initialGroup);
    setGroupFilter(nextGroup);
    if (initialMemberId && ALL_MEMBERS.some((m) => m.id === initialMemberId)) {
      setSelectedId(initialMemberId);
      return;
    }
    const nextList =
      nextGroup === '全部' ? ALL_MEMBERS : ALL_MEMBERS.filter((m) => m.group === nextGroup);
    if (nextList.length > 0) setSelectedId(nextList[0].id);
  }, [initialGroup, initialMemberId]);
  const current =
    filteredMembers.find((m) => m.id === selectedId) ?? filteredMembers[0] ?? ALL_MEMBERS[0];

  const handleSelectMember = (id: string) => {
    setSelectedId(id);
    if (window.innerWidth < 1024) {
      requestAnimationFrame(() => {
        dossierRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    }
  };

  const handleGroupChange = (id: string) => {
    const nextGroup = id as MemberGroup;
    setGroupFilter(nextGroup);
    const nextList =
      nextGroup === '全部'
        ? ALL_MEMBERS
        : ALL_MEMBERS.filter((m) => m.group === nextGroup);
    if (nextList.length > 0) setSelectedId(nextList[0].id);
  };

  return (
    <div className="flex flex-col">
      <PageHeader
        title="立信成员"
        subtitle="整合上海总部、北京央企事业部、三大专业子公司、四大区域分公司、江苏办事处与宁波立信，实现全国一体化执业协同。"
        currentLabel="立信成员"
        stats={[
          { label: '专业子公司', value: '中城联行等4家' },
          { label: '区域机构', value: '京/央企/深/苏/鄂' },
          { label: '协作网络', value: '全国34省市' },
        ]}
        tabs={MEMBER_TABS}
        activeTab={groupFilter}
        onTabChange={handleGroupChange}
        tabsAriaLabel="立信成员类别筛选"
      />

      {/* Primary Directory Explorer */}
      <section className="w-full bg-white py-10 lg:py-14 border-b border-black/[0.08]">
        <div className="max-w-[1280px] mx-auto px-4 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Hairline Member Index */}
          <aside className="lg:col-span-5">
            <div className="pb-3 border-b border-black/[0.12] flex items-center justify-between">
              <span className="text-xs font-medium text-[#071A33]">成员机构名录</span>
              <span className="text-xs text-neutral-500 tabular">
                共 {filteredMembers.length} 家
              </span>
            </div>
            <div className="divide-y divide-black/[0.08]">
              {filteredMembers.map((member) => {
                const active = member.id === current.id;
                return (
                  <button
                    key={member.id}
                    type="button"
                    onClick={() => handleSelectMember(member.id)}
                    className={`group w-full min-h-[56px] py-3.5 px-3 -mx-3 flex items-center justify-between gap-3 text-left cursor-pointer transition-colors duration-150 ${
                      active ? 'bg-[#F8FAFC]' : 'hover:bg-[#F8FAFC]/70'
                    }`}
                  >
                    <div className="min-w-0 space-y-0.5">
                      <div
                        className={`text-[14px] font-medium truncate ${
                          active
                            ? 'text-[#071A33]'
                            : 'text-neutral-700 group-hover:text-[#071A33]'
                        }`}
                      >
                        {member.name}
                      </div>
                      <div className="text-xs text-neutral-500 truncate">{member.meta}</div>
                    </div>
                    <span
                      className={`text-xs shrink-0 ${
                        active ? 'text-[#144098] font-medium' : 'text-neutral-400'
                      }`}
                    >
                      {member.group}
                    </span>
                  </button>
                );
              })}
            </div>
          </aside>

          {/* Right Institutional Dossier */}
          <div
            ref={dossierRef}
            className="lg:col-span-7 lg:sticky lg:top-[84px] scroll-mt-20 border border-black/[0.08] rounded-lg bg-white overflow-hidden"
          >
            <div className="p-6 lg:p-8 border-b border-black/[0.08] bg-[#F8FAFC] space-y-2">
              <div className="flex flex-wrap items-center gap-2 text-xs text-neutral-500">
                <span className="font-medium text-[#144098]">{current.group}</span>
                <span aria-hidden="true">·</span>
                <span>{current.meta}</span>
              </div>
              <h2 className="font-display text-2xl lg:text-[26px] font-medium tracking-tight leading-snug text-[#071A33]">
                {current.name}
              </h2>
            </div>

            <div className="p-6 lg:p-8 space-y-6">
              {current.summary && (
                <div className="space-y-1.5">
                  <div className="text-xs font-medium text-neutral-500">机构概况与业务特长</div>
                  <p className="text-[14px] leading-[1.8] text-neutral-700">{current.summary}</p>
                </div>
              )}

              {current.leader && (
                <div className="border-t border-black/[0.08] pt-5 space-y-1.5">
                  <div className="text-xs font-medium text-[#144098]">主要负责人简介</div>
                  <p className="text-[14px] leading-[1.75] text-[#071A33]">{current.leader}</p>
                </div>
              )}

              {(current.address || current.phone || current.email) && (
                <dl className="border-t border-black/[0.08] pt-5 divide-y divide-black/[0.06] text-[14px]">
                  {current.address && (
                    <div className="py-3 flex items-start gap-3">
                      <MapPin className="w-4 h-4 text-[#144098] mt-1 shrink-0" />
                      <div>
                        <dt className="text-xs text-neutral-500">办公地址</dt>
                        <dd className="text-[#071A33] mt-0.5">{current.address}</dd>
                      </div>
                    </div>
                  )}
                  {current.phone && (
                    <div className="py-3 flex items-start gap-3">
                      <Phone className="w-4 h-4 text-[#144098] mt-1 shrink-0" />
                      <div>
                        <dt className="text-xs text-neutral-500">联系电话</dt>
                        <dd className="text-[#071A33] tabular mt-0.5">
                          {renderPhoneLinks(
                            current.phone,
                            'hover:text-[#144098] underline-offset-2 hover:underline transition-colors',
                          )}
                          {current.fax ? `（传真：${current.fax}）` : ''}
                        </dd>
                      </div>
                    </div>
                  )}
                  {current.email && (
                    <div className="py-3 flex items-start gap-3">
                      <Mail className="w-4 h-4 text-[#144098] mt-1 shrink-0" />
                      <div>
                        <dt className="text-xs text-neutral-500">电子邮箱</dt>
                        <dd className="text-[#071A33] mt-0.5 break-all">
                          {renderEmailLinks(
                            current.email,
                            'hover:text-[#144098] underline-offset-2 hover:underline transition-colors',
                          )}
                        </dd>
                      </div>
                    </div>
                  )}
                </dl>
              )}

              <div className="border-t border-black/[0.08] pt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4">
                <span className="text-xs text-neutral-500">
                  支持跨区域团队联合进场与总部三级质量复核
                </span>
                <button
                  type="button"
                  onClick={() => navigate('contact', { topic: current.name })}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 h-10 sm:h-9 px-4 rounded-lg text-[13px] font-medium text-white bg-[#071A33] hover:bg-[#144098] whitespace-nowrap shrink-0 cursor-pointer transition-colors"
                >
                  联系该机构
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Integration Architecture Strip */}
      <section className="w-full bg-[#F5F6F8] py-12 lg:py-14">
        <div className="max-w-[1280px] mx-auto px-4 space-y-5">
          <div className="space-y-1">
            <span className="text-xs font-medium text-[#144098]">一体化协同</span>
            <h2 className="font-display text-2xl font-medium text-[#071A33]">
              集团化质控与多专业牌照互补架构
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 border border-black/[0.08] rounded-lg overflow-hidden divide-y md:divide-y-0 md:divide-x divide-black/[0.08] bg-white">
            {[
              {
                num: '01',
                title: '上海总部统筹',
                desc: '统一制定技术标准、质量审核制度与信息化工作底稿平台，确保全国任意分支出具的报告保持同等执业公信力。',
              },
              {
                num: '02',
                title: '专业子公司矩阵',
                desc: '联动中城联行房地产土地估价、知识产权、数据资产数商及资信评级等牌照资源，提供一站式多元价值鉴证。',
              },
              {
                num: '03',
                title: '全国分支即时响应',
                desc: '依托北京央企事业部、深圳、江苏、湖北、宁波等节点及34省市协作机构，高效承接重大跨区域实地勘验任务。',
              },
            ].map((item) => (
              <div key={item.num} className="p-6 space-y-2">
                <div className="font-display text-2xl font-medium text-[#144098] tabular">
                  {item.num}
                </div>
                <h3 className="font-display text-lg font-medium text-[#071A33]">{item.title}</h3>
                <p className="text-[13px] leading-relaxed text-neutral-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
