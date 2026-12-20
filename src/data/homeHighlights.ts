export const EDITORIAL_STATS = [
  {
    figure: '三十载',
    en: { figure: '30 years', label: 'Founded in Shanghai', detail: 'Established in 1996, with roots in the Lixin tradition of 1927.' },
    label: '1996年创立于上海',
    detail: '承袭1927年潘序伦“立信”品牌，全国首批证券期货评估机构之一',
  },
  {
    figure: '6大洲39国',
    en: { figure: '39 countries', label: 'Across six continents', detail: 'Hundreds of overseas valuation and advisory projects.' },
    label: '全球项目经验',
    detail: '已完成数百项境外评估及咨询项目，涉及半导体、矿业和港口等领域',
  },
  {
    figure: '连续3年',
    en: { figure: '3 years', label: 'Ranked first in Shanghai', detail: '2021–2023, in Shanghai SASAC’s quality review of appraisers for state-owned assets.' },
    label: '上海国资评估质量评价榜首',
    detail: '2021–2023年，上海市企业国有资产评估项目参与机构执业质量综合评价第一',
  },
  {
    figure: 'IVSC',
    en: { figure: 'IVSC', label: 'Member since 2025', detail: 'International Valuation Standards Council.' },
    label: '国际评估准则理事会成员',
    detail: '2025年加入，增进与全球客户及合作伙伴的互信',
  },
];

// 公司介绍第 24 页（印刷页码 22），仅展示画册已列明的客户。
export const FEATURED_CLIENTS = [
  ['cmg', '招商局集团', 'China Merchants Group'],
  ['cccc', '中国交建', 'China Communications Construction Company'],
  ['crrc', '中国中车', 'CRRC'],
  ['baowu', '中国宝武', 'China Baowu'],
  ['huaneng', '中国华能', 'China Huaneng Group'],
  ['sinopharm', '国药集团', 'Sinopharm'],
  ['cosco', '中远海运', 'COSCO Shipping'],
  ['minmetals', '中国五矿', 'China Minmetals'],
  ['volkswagen', '大众汽车', 'Volkswagen'],
  ['lenovo', '联想集团', 'Lenovo'],
  ['ibm', 'IBM', 'IBM'],
  ['willsemi', '韦尔股份', 'Will Semiconductor'],
];

export const CLIENT_LOGO_SIZE_CLASS: Record<string, string> = {
  cmg: 'max-w-28 h-10 sm:h-[52px]',
  cccc: 'max-w-[144px] h-10 sm:h-12',
  crrc: 'max-w-[136px] h-9 sm:h-11',
  baowu: 'max-w-[140px] h-8 sm:h-10',
  huaneng: 'max-w-28 h-10 sm:h-12',
  sinopharm: 'max-w-[144px] h-9 sm:h-11',
  cosco: 'max-w-[132px] h-11 sm:h-[56px]',
  minmetals: 'max-w-24 h-10 sm:h-12',
  volkswagen: 'max-w-24 h-10 sm:h-[46px]',
  lenovo: 'max-w-[138px] h-7 sm:h-8',
  ibm: 'max-w-[104px] h-9 sm:h-10',
  willsemi: 'max-w-24 h-10 sm:h-12',
};

export const INTERNATIONAL_PROJECTS = [
  {
    subject: 'chip',
    en: {
      category: 'Semiconductors · 2019',
      title: 'Will Semiconductor’s acquisition of Beijing OmniVision',
      detail: 'We valued semiconductor assets across multiple jurisdictions, including the United States and Singapore, for the share-based acquisition. The transaction passed the Chinese securities regulator’s merger review.',
    },
    category: '半导体跨境并购',
    title: '韦尔股份收购北京豪威',
    detail: '2019年，立信承办韦尔股份发行股份收购北京豪威项目。标的资产分布于美国、新加坡等多个国家和地区。项目通过证监会并购重组委第21次会议审核。',
  },
  {
    subject: 'mine',
    en: {
      category: 'South Africa · 2016',
      title: 'Palabora copper mine',
      detail: 'Xuanhua Construction Machinery commissioned Lixin to value the mining rights at Palabora. The transaction received unconditional clearance from the Chinese securities regulator.',
    },
    category: '境外采矿权评估',
    title: '南非帕拉博拉铜矿',
    detail: '2016年，立信受宣化工程机械股份有限公司委托，评估南非帕拉博拉铜矿采矿权。该重组项目获证监会无条件通过，并获《新财富》当年“海外最佳并购项目”。',
  },
  {
    subject: 'port',
    en: {
      category: 'Belgium · Infrastructure',
      title: 'Port of Zeebrugge',
      detail: 'Shanghai International Port Group commissioned our team to conduct an on-site review and valuation in Belgium. The port authority and overseas institutions recognised the findings.',
    },
    category: '港口基础设施评估',
    title: '比利时泽布吕赫港口',
    detail: '受上海国际港务集团委托，立信团队赴比利时开展泽布吕赫港口调研和评估。评估结果获得港务局和境外机构认可。',
  },
] as const;
