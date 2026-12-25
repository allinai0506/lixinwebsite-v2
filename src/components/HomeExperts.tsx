import React from 'react';
import { ArrowRight } from 'lucide-react';
import { BOARD_PROFILES, REGIONAL_LEADERS, EXPERT_NEEDS } from '../data/lixinData';
import { navigate } from '../lib/router';

const experts = [...BOARD_PROFILES, ...REGIONAL_LEADERS];

export function HomeExperts() {
  return (
    <section id="experts" tabIndex={-1} aria-labelledby="experts-title" className="bg-white py-8 sm:py-12 lg:py-16 scroll-mt-16">
      <div className="max-w-[1280px] mx-auto px-4">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
          <h2 id="experts-title" className="lixin-heading font-display text-2xl lg:text-[28px] font-medium text-[#071A33]">
            立信专业团队
          </h2>
          <button type="button" onClick={() => navigate('about', { tab: 'team' })}
            className="inline-flex items-center gap-1 text-[13px] text-[#144098] cursor-pointer hover:underline">
            查看全部团队 <ArrowRight className="size-4" />
          </button>
        </div>
        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-x-8 gap-y-1 sm:gap-y-4">
          {EXPERT_NEEDS.map(({ title, name, specialty, experience }) => {
            const expert = experts.find(person => person.name === name);
            if (!expert) return null;
            return (
              <article key={title} className="flex gap-3 sm:gap-4 pt-3 sm:pt-5 border-t border-[#144098]/25">
                <img src={expert.photo} alt={name} loading="lazy" className="w-[72px] h-24 sm:w-24 sm:h-32 object-cover object-[center_18%] rounded-md shrink-0" />
                <div className="flex flex-col items-start">
                  <h3 className="flex flex-wrap items-baseline gap-x-3">
                    <span className="font-display text-lg sm:text-xl text-marine">{name}</span>
                    <span className="text-[13px] font-medium text-accent">{title}</span>
                  </h3>
                  <p className="mt-1 sm:mt-2 text-[13px] leading-5 sm:leading-6 text-neutral-600">{experience}</p>
                  <div className="mt-auto flex flex-wrap gap-x-4 text-[13px] text-[#144098]">
                    <button type="button" aria-label={title + '专业团队'} className="min-h-11 cursor-pointer hover:underline"
                      onClick={() => navigate('about', { tab: 'team', specialty })}>查看团队</button>
                    <button type="button" aria-label={'咨询' + title} className="inline-flex items-center gap-1 min-h-11 cursor-pointer hover:underline"
                      onClick={() => navigate('contact', { topic: title })}>业务咨询 <ArrowRight className="size-3.5" /></button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
