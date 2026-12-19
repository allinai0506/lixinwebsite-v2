import React, { useEffect, useState } from 'react';
import { ArrowRight, ArrowUpRight, FileText, X } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { navigate } from '../lib/router';
import { useBodyScrollLock } from '../lib/useBodyScrollLock';
import { useHScrollFade } from '../lib/useHScrollFade';
import {
  INSIGHT_ARTICLES,
  InsightArticle,
  RESEARCH_PUBLICATIONS,
  RESEARCH_TOPIC_OPTIONS,
  ResearchTopicId,
} from '../data/lixinData';

interface InsightsPageProps {
  initialArticleId?: string;
  initialCategory?: string;
}

type CategoryFilter = 'all' | '立信新闻' | '专业洞察' | '行业动态' | 'research';

const VALID_CATEGORIES = new Set<CategoryFilter>([
  'all',
  '立信新闻',
  '专业洞察',
  '行业动态',
  'research',
]);

const INSIGHT_TABS: { id: CategoryFilter; label: string }[] = [
  { id: 'all', label: '全部发布' },
  { id: '立信新闻', label: '立信新闻' },
  { id: '专业洞察', label: '专业洞察' },
  { id: '行业动态', label: '行业动态' },
  { id: 'research', label: '准则研究与课题' },
];

const TOPIC_LABEL_MAP: Record<Exclude<ResearchTopicId, 'all'>, string> = {
  standards: '评估准则',
  'soe-compliance': '国资与合规',
  'data-ip': '数据与知识产权',
  mining: '矿业权',
  performance: '绩效评价',
};

export const InsightsPage: React.FC<InsightsPageProps> = ({
  initialArticleId,
  initialCategory,
}) => {
  const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>(
    initialCategory && VALID_CATEGORIES.has(initialCategory as CategoryFilter)
      ? (initialCategory as CategoryFilter)
      : 'all',
  );
  const [topicFilter, setTopicFilter] = useState<ResearchTopicId>('all');
  const [activeArticle, setActiveArticle] = useState<InsightArticle | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const researchTabsRef = useHScrollFade<HTMLElement>();

  useBodyScrollLock(!!activeArticle);

  useEffect(() => {
    if (initialCategory && VALID_CATEGORIES.has(initialCategory as CategoryFilter)) {
      setCategoryFilter(initialCategory as CategoryFilter);
    }
  }, [initialCategory]);

  useEffect(() => {
    if (initialArticleId) {
      const found = INSIGHT_ARTICLES.find((a) => a.id === initialArticleId);
      if (found) setActiveArticle(found);
    }
  }, [initialArticleId]);

  useEffect(() => {
    if (!activeArticle) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveArticle(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeArticle]);

  const filtered =
    categoryFilter === 'all' || categoryFilter === 'research'
      ? INSIGHT_ARTICLES
      : INSIGHT_ARTICLES.filter((a) => a.category === categoryFilter);

  const filteredResearch =
    topicFilter === 'all'
      ? RESEARCH_PUBLICATIONS
      : RESEARCH_PUBLICATIONS.filter((pub) => pub.topics.includes(topicFilter));

  const leadArticle = filtered[0];
  const featuredArticles = filtered.slice(1, 3);
  const archiveArticles = filtered.slice(3);

  return (
    <div className="flex flex-col">
      <PageHeader
        title="新闻中心"
        subtitle="发布立信要闻、前沿跨境与数据资产专业洞察及评估准则实务研究课题。"
        currentLabel="新闻中心"
        stats={[
          { label: '频道覆盖', value: '要闻 / 洞察 / 准则研究' },
          { label: '准则课题', value: `${RESEARCH_PUBLICATIONS.length}项重点成果` },
          { label: '精选简报', value: `${INSIGHT_ARTICLES.length}篇刊发` },
        ]}
        tabs={INSIGHT_TABS}
        activeTab={categoryFilter}
        onTabChange={(id) => setCategoryFilter(id as CategoryFilter)}
        tabsAriaLabel="文章与研究分类筛选"
      />

      {categoryFilter === 'research' ? (
        <>
          {/* Research Column Band 1: Authoritative Positioning */}
          <section className="w-full bg-white py-12 lg:py-16 border-b border-black/[0.08]">
            <div className="max-w-[1280px] mx-auto px-4 space-y-8">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
                <div className="lg:col-span-7 space-y-3">
                  <div className="flex items-center gap-2">
                    <span className="w-5 h-[2px] bg-[#1447A6] shrink-0" aria-hidden="true" />
                    <span className="text-xs font-medium tracking-wide text-[#1447A6]">
                      立信准则研究与实务课题
                    </span>
                  </div>
                  <h2 className="font-display text-3xl lg:text-[34px] font-medium tracking-tight leading-tight text-[#071A33]">
                    参与起草标准的人来做评估
                  </h2>
                  <p className="text-[14px] lg:text-[15px] leading-[1.85] text-neutral-600 max-w-2xl">
                    自2004年起，立信长期受托参与中国资产评估协会、上海市国资委、财政部及上海资产评估协会等机构的准则起草、规范指引、审核清单与前沿课题研究，并将研究成果持续沉淀为项目执业与三级质控标准。
                  </p>
                </div>

                <div className="lg:col-span-5 grid grid-cols-3 border-t lg:border-t-0 lg:border-l border-black/[0.08] pt-6 lg:pt-0 lg:pl-8 gap-4">
                  <div className="space-y-1">
                    <div className="font-display text-2xl lg:text-[26px] font-medium text-[#071A33] tabular">
                      {RESEARCH_PUBLICATIONS.length}项
                    </div>
                    <div className="text-xs text-neutral-500">重要课题与准则编写</div>
                  </div>
                  <div className="space-y-1">
                    <div className="font-display text-2xl lg:text-[26px] font-medium text-[#071A33] tabular">
                      2004至2025
                    </div>
                    <div className="text-xs text-neutral-500">持续研究跨度</div>
                  </div>
                  <div className="space-y-1">
                    <div className="font-display text-2xl lg:text-[26px] font-medium text-[#1447A6] tabular">
                      IVS
                    </div>
                    <div className="text-xs text-neutral-500">国际评估准则翻译承担</div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Research Column Band 2: Topic Filter + Broadsheet Archive Ledger */}
          <section className="w-full bg-[#F5F6F8] py-12 lg:py-16">
            <div className="max-w-[1280px] mx-auto px-4 space-y-6">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-black/[0.1]">
                <nav
                  aria-label="研究主题筛选"
                  ref={researchTabsRef}
                  className="flex flex-nowrap sm:flex-wrap items-center gap-x-6 overflow-x-auto no-scrollbar -mx-4 px-4 sm:mx-0 sm:px-0 -mb-px"
                >
                  {RESEARCH_TOPIC_OPTIONS.map((opt) => {
                    const active = topicFilter === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setTopicFilter(opt.id)}
                        className={`pb-3 text-[14px] border-b-2 transition-colors whitespace-nowrap cursor-pointer ${
                          active
                            ? 'border-[#1447A6] text-[#071A33] font-medium'
                            : 'border-transparent text-neutral-500 hover:text-[#071A33]'
                        }`}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </nav>
                <span className="pb-3 text-xs text-neutral-500 tabular shrink-0">
                  共 {filteredResearch.length} 项研究成果
                </span>
              </div>

              {filteredResearch.length > 0 ? (
                <div className="bg-white border border-black/[0.08] rounded-lg divide-y divide-black/[0.08] overflow-hidden">
                  {filteredResearch.map((pub) => (
                    <article
                      key={pub.id}
                      className="p-6 lg:px-8 lg:py-7 grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 items-start hover:bg-[#F8FAFC] transition-colors"
                    >
                      <div className="lg:col-span-3 space-y-1.5">
                        <div className="font-display text-xl font-medium text-[#071A33] tabular">
                          {pub.year}
                        </div>
                        <div className="text-xs font-medium text-[#1447A6]">
                          {pub.commissioner}
                        </div>
                        <div className="text-xs text-neutral-500 leading-relaxed">
                          {pub.topics.map((t) => TOPIC_LABEL_MAP[t]).join(' · ')}
                        </div>
                      </div>

                      <div className="lg:col-span-7 space-y-2.5">
                        <h3 className="font-display text-lg lg:text-[19px] font-medium tracking-tight leading-snug text-[#071A33]">
                          {pub.title}
                        </h3>
                        <p className="text-[14px] leading-[1.8] text-neutral-600">
                          {pub.summary}
                        </p>
                      </div>

                      <div className="lg:col-span-2 flex lg:justify-end pt-1">
                        <button
                          type="button"
                          onClick={() => navigate('contact', { topic: pub.contactTopic })}
                          className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#071A33] hover:text-[#1447A6] whitespace-nowrap cursor-pointer transition-colors"
                        >
                          咨询相关实务
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </article>
                  ))}
                </div>
              ) : (
                <div className="bg-white border border-black/[0.08] rounded-lg p-10 text-center space-y-3">
                  <p className="text-[14px] text-neutral-600">当前筛选主题下暂无记录。</p>
                  <button
                    type="button"
                    onClick={() => setTopicFilter('all')}
                    className="inline-flex items-center gap-1.5 h-9 px-4 rounded-lg text-[13px] font-medium text-white bg-[#071A33] hover:bg-[#1447A6] cursor-pointer transition-colors"
                  >
                    显示全部研究
                  </button>
                </div>
              )}

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2 text-xs text-neutral-500">
                <span>
                  以上为立信公开发布的代表性准则起草与课题研究成果；如需实务交流，欢迎联系对应专业团队。
                </span>
                <button
                  type="button"
                  onClick={() => navigate('about', { tab: 'credentials' })}
                  className="inline-flex items-center gap-1 text-xs font-medium text-[#1447A6] hover:text-[#071A33] whitespace-nowrap cursor-pointer transition-colors"
                >
                  查看完整资质与行业贡献名录
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </section>
        </>
      ) : (
        <>
          {/* Band 1: Magazine Cover Lead Feature */}
      {leadArticle && (
        <section className="w-full bg-white py-12 lg:py-16 border-b border-black/[0.08]">
          <div className="max-w-[1280px] mx-auto px-4">
            <article className="grid grid-cols-1 lg:grid-cols-12 border border-black/[0.08] rounded-lg overflow-hidden bg-white">
              <div className="lg:col-span-7 relative min-h-[260px] lg:min-h-[380px] bg-[#071A33] overflow-hidden">
                {leadArticle.image && !failedImages[leadArticle.id] ? (
                  <img
                    src={leadArticle.image}
                    alt={leadArticle.imageAlt ?? leadArticle.title}
                    referrerPolicy="no-referrer"
                    onError={() =>
                      setFailedImages((prev) => ({ ...prev, [leadArticle.id]: true }))
                    }
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                ) : (
                  <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-white/60">
                    <FileText className="w-10 h-10 mb-2" />
                    <span className="text-sm">{leadArticle.category}</span>
                  </div>
                )}
              </div>

              <div className="lg:col-span-5 p-6 lg:p-10 flex flex-col justify-between gap-6 border-t lg:border-t-0 lg:border-l border-black/[0.08]">
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-neutral-500 tabular">
                    <span className="font-medium text-[#1447A6]">{leadArticle.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{leadArticle.date}</span>
                    <span aria-hidden="true">·</span>
                    <span>{leadArticle.readTime}</span>
                  </div>

                  <h2 className="font-display text-2xl lg:text-[26px] font-medium tracking-tight leading-snug text-[#071A33]">
                    <button
                      type="button"
                      onClick={() => setActiveArticle(leadArticle)}
                      className="text-left hover:text-[#1447A6] transition-colors cursor-pointer"
                    >
                      {leadArticle.title}
                    </button>
                  </h2>

                  <p className="text-[14px] leading-[1.8] text-neutral-600">
                    {leadArticle.excerpt}
                  </p>
                </div>

                <div className="pt-5 border-t border-black/[0.08] flex items-center justify-between gap-3">
                  <span className="text-xs text-neutral-500">{leadArticle.author}</span>
                  <button
                    type="button"
                    onClick={() => setActiveArticle(leadArticle)}
                    className="inline-flex items-center gap-1.5 h-9 px-4 rounded-lg text-[13px] font-medium text-white bg-[#071A33] hover:bg-[#1447A6] whitespace-nowrap cursor-pointer transition-colors"
                  >
                    阅读全文简报
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </article>
          </div>
        </section>
      )}

      {/* Band 2: Featured Perspectives + Archive Ledger */}
      <section className="w-full bg-[#F5F6F8] py-12 lg:py-16">
        <div className="max-w-[1280px] mx-auto px-4 space-y-12">
          {featuredArticles.length > 0 && (
            <div className="space-y-6">
              <div className="flex items-center gap-2">
                <span className="w-5 h-[2px] bg-[#1447A6] shrink-0" aria-hidden="true" />
                <h2 className="font-display text-2xl font-medium text-[#071A33]">精选专题与动态</h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 border border-black/[0.08] rounded-lg overflow-hidden divide-y md:divide-y-0 md:divide-x divide-black/[0.08] bg-white">
                {featuredArticles.map((article) => (
                  <article key={article.id} className="group flex flex-col justify-between">
                    {article.image && !failedImages[article.id] && (
                      <div className="relative aspect-[16/8] w-full overflow-hidden bg-[#071A33] border-b border-black/[0.08]">
                        <img
                          src={article.image}
                          alt={article.imageAlt ?? article.title}
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setFailedImages((prev) => ({ ...prev, [article.id]: true }))
                          }
                          className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                        />
                      </div>
                    )}
                    <div className="p-6 lg:p-7 flex-1 flex flex-col justify-between gap-5">
                      <div className="space-y-2.5">
                        <div className="flex flex-wrap items-center gap-2 text-xs text-neutral-500 tabular">
                          <span className="font-medium text-[#1447A6]">{article.category}</span>
                          <span aria-hidden="true">·</span>
                          <span>{article.date}</span>
                          <span aria-hidden="true">·</span>
                          <span>{article.readTime}</span>
                        </div>
                        <h3 className="font-display text-xl font-medium tracking-tight leading-snug text-[#071A33]">
                          <button
                            type="button"
                            onClick={() => setActiveArticle(article)}
                            className="text-left hover:text-[#1447A6] transition-colors cursor-pointer"
                          >
                            {article.title}
                          </button>
                        </h3>
                        <p className="text-[14px] leading-relaxed text-neutral-600">
                          {article.excerpt}
                        </p>
                      </div>

                      <div className="pt-4 border-t border-black/[0.06] flex items-center justify-between gap-3">
                        <span className="text-xs text-neutral-500">{article.author}</span>
                        <button
                          type="button"
                          onClick={() => setActiveArticle(article)}
                          className="inline-flex items-center gap-1 text-xs font-medium text-[#071A33] hover:text-[#1447A6] cursor-pointer transition-colors"
                        >
                          阅读全文
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          )}

          {archiveArticles.length > 0 && (
            <div className="space-y-5">
              <div className="flex items-center justify-between border-b border-black/[0.12] pb-3">
                <h2 className="font-display text-xl font-medium text-[#071A33]">近期档案目录</h2>
                <span className="text-xs text-neutral-500 tabular">
                  共 {archiveArticles.length} 篇
                </span>
              </div>
              <div className="divide-y divide-black/[0.08] border-b border-black/[0.08]">
                {archiveArticles.map((article) => (
                  <button
                    key={article.id}
                    type="button"
                    onClick={() => setActiveArticle(article)}
                    className="group w-full py-5 text-left grid grid-cols-1 md:grid-cols-12 gap-3 items-baseline hover:bg-white/70 px-3 -mx-3 transition-colors cursor-pointer"
                  >
                    <div className="md:col-span-2 text-xs text-neutral-500 tabular">
                      {article.date}
                    </div>
                    <div className="md:col-span-2 text-xs font-medium text-[#1447A6]">
                      {article.category}
                    </div>
                    <div className="md:col-span-6 font-display text-[17px] font-medium text-[#071A33] group-hover:text-[#1447A6] transition-colors">
                      {article.title}
                    </div>
                    <div className="md:col-span-2 flex items-center md:justify-end gap-1.5 text-xs text-neutral-500">
                      <span>{article.readTime}</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:text-[#1447A6] transition-all" />
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
        </>
      )}

      {/* Editorial Reader Modal */}
      {activeArticle && (
        <div
          className="fixed inset-0 z-50 bg-[#071A33]/65 backdrop-blur-[2px] flex items-center justify-center p-3 sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="article-modal-title"
          onClick={() => setActiveArticle(null)}
        >
          <div
            className="bg-white rounded-lg border border-black/[0.08] shadow-[0_12px_36px_rgba(7,26,51,0.2)] max-w-3xl w-full max-h-[90dvh] overflow-y-auto overscroll-contain"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 z-10 bg-white px-6 lg:px-8 py-4 border-b border-black/[0.08] flex items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-2 text-xs text-neutral-500 tabular">
                <span className="text-[#1447A6] font-medium">{activeArticle.category}</span>
                <span aria-hidden="true">·</span>
                <span>{activeArticle.date}</span>
                <span aria-hidden="true">·</span>
                <span>{activeArticle.author}</span>
              </div>
              <button
                type="button"
                onClick={() => setActiveArticle(null)}
                aria-label="关闭阅读"
                className="w-8 h-8 rounded-lg inline-flex items-center justify-center text-neutral-500 hover:text-[#071A33] hover:bg-neutral-100 cursor-pointer shrink-0 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <article className="px-6 lg:px-8 py-7 lg:py-8 space-y-6">
              <h3
                id="article-modal-title"
                className="font-display text-2xl lg:text-[26px] font-medium tracking-tight leading-snug text-[#071A33]"
              >
                {activeArticle.title}
              </h3>

              {activeArticle.image && !failedImages[activeArticle.id] && (
                <figure className="space-y-2">
                  <img
                    src={activeArticle.image}
                    alt={activeArticle.imageAlt ?? activeArticle.title}
                    referrerPolicy="no-referrer"
                    className="w-full aspect-[16/9] object-cover rounded-lg border border-black/[0.08]"
                  />
                  {activeArticle.imageAlt && (
                    <figcaption className="text-xs leading-snug text-neutral-500">
                      {activeArticle.imageAlt}
                    </figcaption>
                  )}
                </figure>
              )}

              <div className="space-y-4 text-[15px] leading-[1.85] text-neutral-700 max-w-prose">
                {activeArticle.body.map((para) => (
                  <p key={para}>{para}</p>
                ))}
              </div>
            </article>
          </div>
        </div>
      )}
    </div>
  );
};
