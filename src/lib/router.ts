import { useEffect, useState } from 'react';

export type RouteKey =
  | 'home'
  | 'about'
  | 'practices'
  | 'mandates'
  | 'members'
  | 'insights'
  | 'careers'
  | 'contact'
  | 'en'
  | 'privacy'
  | 'compliance';

export interface RouteState {
  page: RouteKey;
  params: URLSearchParams;
}

export const ROUTE_TITLES: Record<RouteKey, string> = {
  home: '上海立信资产评估有限公司 | 评定当下价值之实，估算未来发展之势',
  about: '走进立信 | 上海立信资产评估有限公司',
  practices: '服务领域 | 上海立信资产评估有限公司',
  mandates: '公司业绩 | 上海立信资产评估有限公司',
  members: '立信成员 | 上海立信资产评估有限公司',
  insights: '新闻中心 | 上海立信资产评估有限公司',
  careers: '诚聘英才 | 上海立信资产评估有限公司',
  contact: '联系我们 | 上海立信资产评估有限公司',
  en: 'Shanghai Lixin Appraisal Co., Ltd. | Institutional Valuation Advisory',
  privacy: '隐私政策 | 上海立信资产评估有限公司',
  compliance: '合规与监督通道 | 上海立信资产评估有限公司',
};

const VALID_PAGES = new Set<RouteKey>([
  'home',
  'about',
  'practices',
  'mandates',
  'members',
  'insights',
  'careers',
  'contact',
  'en',
  'privacy',
  'compliance',
]);

export function parseHash(hash: string): RouteState {
  const raw = hash.replace(/^#\/?/, '').trim();
  if (!raw) {
    return { page: 'home', params: new URLSearchParams() };
  }
  const [pathPart, queryPart = ''] = raw.split('?');
  const candidate = pathPart.replace(/\/+$/, '') as RouteKey;
  return {
    page: VALID_PAGES.has(candidate) ? candidate : 'home',
    params: new URLSearchParams(queryPart),
  };
}

export function navigate(page: RouteKey, query?: Record<string, string>) {
  const params = new URLSearchParams();
  if (query) {
    Object.entries(query).forEach(([k, v]) => {
      if (v) params.set(k, v);
    });
  }
  const qs = params.toString();
  const nextHash = page === 'home' ? (qs ? `#/?${qs}` : '#/') : `#/${page}${qs ? `?${qs}` : ''}`;
  if (window.location.hash !== nextHash) {
    window.location.hash = nextHash;
  } else {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}

export function useHashRoute(): RouteState {
  const [route, setRoute] = useState<RouteState>(() => parseHash(window.location.hash));

  useEffect(() => {
    const handleHashChange = () => {
      setRoute(parseHash(window.location.hash));
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  useEffect(() => {
    const lang = route.params.get('lang');
    if (route.page === 'privacy' && lang === 'en') {
      document.title = 'Privacy Policy | Shanghai Lixin Appraisal Co., Ltd.';
    } else if (route.page === 'compliance' && lang === 'en') {
      document.title = 'Compliance & Ethics | Shanghai Lixin Appraisal Co., Ltd.';
    } else {
      document.title = ROUTE_TITLES[route.page];
    }
  }, [route.page, route.params]);

  return route;
}
