export interface MethodologyScenario {
  id: string;
  label: string;
  subtitle: string;
  pingTitle: string;
  pingDescription: string;
  pingCheckpoints: string[];
  guTitle: string;
  guDescription: string;
  guModels: string[];
  standardBasis: string;
  deliverable: string;
}

export interface PracticeArea {
  id: string;
  category: 'capital' | 'real-estate' | 'advisory';
  categoryLabel: string;
  title: string;
  summary: string;
  spanWide?: boolean;
  image?: string;
  imageAlt?: string;
  regulatoryBasis: string;
  deliverables: string[];
  typicalClients: string;
}

export interface LandmarkCase {
  year: string;
  title: string;
  category: string;
  metricValue: string;
  metricLabel: string;
  description: string;
}

export interface InsightArticle {
  id: string;
  category: '立信新闻' | '专业洞察' | '行业动态';
  date: string;
  readTime: string;
  title: string;
  excerpt: string;
  image?: string;
  imageAlt?: string;
  author: string;
  body: string[];
}

export interface ExpertMember {
  name: string;
  role: string;
  credentials: string;
  specialty: string;
  photo?: string;
}

export interface OfficeLocation {
  id: string;
  region: string;
  name: string;
  type: string;
  founded?: string;
  address: string;
  postcode: string;
  phone: string;
  fax?: string;
  email: string;
  contactPerson?: string;
  leaderProfile?: string;
  highlights?: string;
  website?: string;
}

export interface CareerOpening {
  id: string;
  title: string;
  locations: string;
  headcount: string;
  summary: string;
  qualifications: string[];
  responsibilities: string[];
}

export const LOGO_IMAGE = '/src/assets/images/brand/logo_lixin.png';
export const LOGO_WHITE_IMAGE = '/src/assets/images/brand/logo_lixin_white.png';
export const WECHAT_QR_IMAGE = '/src/assets/images/brand/wechat_qr_lixin.png';
export const HERO_IMAGE = '/src/assets/images/hero_lujiazui_accurate_sunny_1798153640851.jpg';
export const EDITORIAL_STUDY_IMAGE = '/src/assets/images/lixin_anchor_spirit_1797651765726.jpg';
export const PAN_PORTRAIT_IMAGE = '/src/assets/images/pan_xulun_portrait.png';
export const PAN_CALLIGRAPHY_IMAGE = '/src/assets/images/pan_xulun_calligraphy.png';
export const OUTBOUND_IMAGE = '/src/assets/images/insight_outbound_alliance_1797603581632.jpg';
export const INDUSTRIAL_TECH_IMAGE = '/src/assets/images/practice_industrial_tech_1797603580803.jpg';
export const MINING_ENERGY_IMAGE = '/src/assets/images/practice_mining_energy_1797645704891.jpg';
export const MANDATES_ARCH_IMAGE = '/src/assets/images/mandates_data_architecture_1797645704399.jpg';
export const TEAM_BOARD_GROUP_IMAGE = '/src/assets/images/team/team_board_group.jpg';
export const TEAM_ALL_GROUP_IMAGE = '/src/assets/images/team/team_all_group.jpg';

export const INSTITUTIONAL_METRICS = [
  {
    value: '1996年',
    unit: '创立于上海',
    detail: '承袭1927年潘序伦“立信”品牌，全国首批证券期货相关业务评估机构之一',
  },
  {
    value: '3.2亿+',
    unit: '2021年业务收入新高',
    detail: '2014年超1亿元，2021年达32,177万元（中评协收入第8名、总部第5名）',
  },
  {
    value: '6大洲39国',
    unit: '全球服务网络',
    detail: '国内覆盖34个省市，2017年完成欧美及俄罗斯商标注册，2025年加入IVSC',
  },
  {
    value: '全国文明单位',
    unit: '上海国资质量榜首',
    detail: '2021–2023年连续3年名列上海国资委执业质量综合评价榜首，连膺五届上海市文明单位',
  },
];

export const CREDENTIALS_AND_HONORS = [
  {
    title: '核心执业资质',
    items: [
      '全国首批取得证券期货相关业务评估资格证书的评估机构之一',
      '国土资源部颁发探矿权采矿权评估资格证书（沪上少数兼营资产与矿权评估机构之一）',
      '财政部预算评审中心获聘资产评估机构，自2003年起开展财政绩效评价',
      '1998年率先建立ISO9001品质管理体系（香港品质保证局认证），1999年获ISO认证',
      '上海数据交易所会员证书、数商证书、数据中介凭证与数据商登记证书',
      '中城联行房地产估价一级与全国土地评估资格；江苏分公司国资与司法评估资格',
    ],
  },
  {
    title: '机构荣誉与品牌公信力',
    items: [
      '2025年荣膺“全国文明单位”荣誉称号（此前连续5届获“上海市文明单位”）',
      '2025年正式加入国际评估准则理事会（IVSC）',
      '2023年连续第3年名列上海国资委“上海市企业国有资产评估执业质量综合评价”榜首',
      '2021年中评协综合评价业务收入排名全国第8名、总部业务收入第5名',
      '2019年成为上海证券交易所首批评估专家成员单位；2026年入列上海出海服务联盟',
      '2018年获中华全国总工会“模范职工小家”；2015年获全国妇联“巾帼文明岗”',
    ],
  },
];

export const METHODOLOGY_SCENARIOS: MethodologyScenario[] = [
  {
    id: 'ma-ipo',
    label: '并购重组与IPO',
    subtitle: '以穿透式核查夯实交易定价基石，以多情景预测经受证券监管问询。',
    pingTitle: '评定基准日存量资产与财务真实性',
    pingDescription:
      '围绕资产占有、权属合规、表外无形资产识别及在建工程与存货可变现净值开展逐项实地勘查与清查核对，确保估值基准日底数无遗漏。',
    pingCheckpoints: [
      '股权架构与核心资产权属穿透核验',
      '商誉减值测试与合并对价分摊（PPA）底层资产识别',
      '关联交易公允性与历史经营数据真实性复核',
    ],
    guTitle: '估算协同效应与未来自由现金流',
    guDescription:
      '构建符合中国证监会及交易所问询要求的收益法模型（FCFF/FCFE），动态量化行业周期、产能爬坡、研发转化率与加权平均资本成本（WACC）。',
    guModels: [
      '收益法（DCF）多期增长与敏感性压力测试',
      '上市公司同行业可比交易倍数交叉验证',
      '业绩承诺可实现性与折现率风险溢价校准',
    ],
    standardBasis: '《资产评估准则：企业价值》《证监会监管规则适用指引：评估类第1号》',
    deliverable: '证券业务资产评估报告、估值报告及交易所问询专业回复意见',
  },
  {
    id: 'outbound',
    label: '企业跨境出海',
    subtitle: '作为上海市企业走出去专业服务联盟首批评估机构，护航中资全球化布局。',
    pingTitle: '评定境外标的地缘合规与实体资产',
    pingDescription:
      '跨时区现场勘验境外工厂、矿山、医疗机构或研发中心，协同海外律所与审计团队校准不同会计准则（IFRS/US GAAP）下的资产账面差异。',
    pingCheckpoints: [
      '东道国土地产权、特许经营权及环保合规核验',
      '跨境供应链重置成本与汇率波动敞口测算',
      '外资并购及国资境外投资（ODI）备案底价复核',
    ],
    guTitle: '估算跨境税制、国别风险与现金流汇回',
    guDescription:
      '将国别主权风险溢价（CRP）、跨境预提税、当地市场渗透曲线纳入折现率与现金流预测，协助企业规避高溢价交易与后续减值风险。',
    guModels: [
      '国际评估准则（IVS）与国资监管准则双轨估值桥接',
      '国别风险溢价（CRP）与多币种折现率（WACC）匹配模型',
      '医疗健康、先进制造出海东南亚及欧美市场渗透测算',
    ],
    standardBasis: '国际评估准则（IVS）、国资委《中央企业境外国有产权管理暂行办法》',
    deliverable: '跨境并购估值咨询报告、ODI备案评估报告、投后减值预警模型',
  },
  {
    id: 'new-quality',
    label: '数据资产与新质生产力',
    subtitle: '面向未盈利硬科技、生物医药与数据资源入表，解决传统估值失效难题。',
    pingTitle: '评定技术成熟度、专利壁垒与数据确权',
    pingDescription:
      '结合技术总工程师与产业专家团队，对临床管线、半导体专利族及企业数据资源进行合规确权、脱敏治理状态评估与成本归集核查。',
    pingCheckpoints: [
      '数据资产合规性、血缘链路与应用场景核验',
      '核心发明专利剩余经济寿命与技术替代周期判定',
      '研发投入资本化归集与重置成本精确计量',
    ],
    guTitle: '估算实物期权、管线净现值与超额收益',
    guDescription:
      '针对尚处研发投入期或指数级成长阶段的新质生产力资产，突破单一线性现金流假设，引入风险调整净现值（rNPV）与多期超额收益法（MEEM）。',
    guModels: [
      '生物医药管线风险调整净现值（rNPV）与临床阶段概率树',
      '数据资产多期超额收益法（MEEM）与收益分成法',
      '人工智能及硬科技企业实物期权（Black-Scholes/二叉树）模型',
    ],
    standardBasis: '《数据资产评估指导意见》《资产评估专家指引第12号：金融企业数据资产》',
    deliverable: '数据资产入表与质押融资评估报告、科技成果作价入股及专利估值报告',
  },
  {
    id: 'soe-judicial',
    label: '国资改革与司法鉴证',
    subtitle: '严守法定程序与独立公正底线，确保国有资产安全与司法裁判有据可依。',
    pingTitle: '评定法定基准日盘点与权属瑕疵剥离',
    pingDescription:
      '严格按照国资监管与人民法院委托规范，执行资产逐台逐宗盘点、诉讼保全标的现状固定、涉税剥离及历史遗留权属问题界定。',
    pingCheckpoints: [
      '国资进场交易挂牌底价资产清查与核准备案配合',
      '破产重整清算价值与持续经营价值对比',
      '知识产权侵权损害赔偿、股权回购争议等司法鉴定取证',
    ],
    guTitle: '估算混改溢价、重整偿债能力与绩效产出',
    guDescription:
      '综合考虑国企混改引入战投后的治理效能提升、破产重整计划下的未来偿债现金流预测，以及财政预算资金全周期绩效产出评估。',
    guModels: [
      '财政支出项目投入、过程、产出与效益全维度绩效指标体系',
      '司法争议损失因果关系量化与无侵权假设利润恢复测算',
      '矿业权、海域使用权等自然资源折现现金流与可比销售法',
    ],
    standardBasis: '《企业国有资产评估管理暂行办法》《人民法院委托评估工作规范》',
    deliverable: '国资核准备案评估报告、司法鉴定意见书、财政预算绩效评价报告',
  },
];

export const PRACTICE_AREAS: PracticeArea[] = [
  {
    id: 'enterprise-valuation',
    category: 'capital',
    categoryLabel: '资产评估',
    title: '企业价值与各类单项资产评估',
    summary:
      '具备证券期货相关业务评估资格，覆盖境内外企业改制、IPO上市、股权转让、并购重组、中外合资合作及破产清算整体评估，以及机器设备、房屋建筑物、土地、债权、商标、专利、专有技术、软件著作权、客户关系、合同及金融衍生工具等单项资产评估。',
    spanWide: true,
    image: INDUSTRIAL_TECH_IMAGE,
    imageAlt: '现代科研与精密制造产业园区建筑立面',
    regulatoryBasis: '中国证监会及沪深北交易所监管指引、企业国有资产评估准则',
    deliverables: [
      '投资设立、企业改制、IPO上市、兼并收购或分立及重大资产重组整体评估',
      '财务报告目的评估（商誉减值测试、合并对价分摊 PPA、金融工具及股份支付）',
      '机器设备、房屋建筑物、土地、债权、抵押、拍卖、租赁及破产清算单项资产评估',
      '商标、专利权、专有技术、软件著作权、客户关系与合同权益估值',
    ],
    typicalClients: '大型国有产业集团、A股及境外上市公司、拟IPO科创企业、商业银行及司法机构',
  },
  {
    id: 'outbound-valuation',
    category: 'capital',
    categoryLabel: '跨境估值',
    title: '跨境出海与国际估值咨询',
    summary:
      '作为国际评估准则理事会（IVSC）成员及上海出海联盟首批评估机构，已完成全球6大洲39个国家的数百项评估及咨询项目，涵盖比利时泽布吕赫港、南非帕拉博拉铜矿与韦尔股份收购北京豪威等经典案例。',
    regulatoryBasis: '国际评估准则（IVS）、中国资产评估准则及跨境ODI监管要求',
    deliverables: [
      '境外标的尽职调查与并购估值（支持中英文双语报告）',
      '境外投资（ODI）国资备案及中外合资合作专项资产评估',
      '海外子公司投后整合及年度财务报告减值测试',
      '医疗健康、新能源、高端装备制造业出海东南亚及欧美估值模型搭建',
    ],
    typicalClients: '跨国制造龙头、出海创新药企、央国企境外子公司、境内外产业投资基金',
  },
  {
    id: 'real-estate-land',
    category: 'real-estate',
    categoryLabel: '房地产与土地',
    title: '房地产、土地与城市更新评估',
    summary:
      '联合旗下具备一级房地产估价资质及全国土地评估资格的中城联行（上海）房地产土地评估有限公司，年均承接超500个项目、评估面积数百万平方米、总价值逾千亿元。',
    regulatoryBasis: '《房地产估价规范》《城镇土地估价规程》及公募REITs指引',
    deliverables: [
      '大型商业综合体、星级酒店、大型住宅小区及工业厂房价值评估',
      '基础设施公募REITs与类REITs底层不动产现金流评估',
      '城市更新、土地收储及房屋征收补偿专项估价',
      '商业银行抵押贷款、信托机构及AMC不良资产包处置公允价值评估',
    ],
    typicalClients: '商业银行、信托机构、AMC资产管理公司、开发园区平台及大型房企',
  },
  {
    id: 'mining-resources',
    category: 'real-estate',
    categoryLabel: '矿业权评估',
    title: '矿业权与油气自然资源评估',
    summary:
      '矿业权评估部始建于1999年，2001年于北京成立独立法人公司，2016年合并至上海总部，是沪上少数兼营资产评估与矿业权评估的专业机构之一，擅长油气资源、压覆矿产补偿、矿业抵押贷款与涉矿司法专家出庭质证。',
    image: MINING_ENERGY_IMAGE,
    imageAlt: '现代矿产资源开发与清洁能源工程航拍实景',
    regulatoryBasis: '《中国矿业权评估准则》及自然资源部出让收益评估规范',
    deliverables: [
      '探矿权、采矿权出让收益及市场流转价值评估',
      '油气资源资产、压覆矿产及非正常关闭矿山补偿价值评估',
      '矿山企业境内外上市并购资源储量估值与“合资格人-CP”协作',
      '涉矿司法争议鉴定与专家辅助人出庭质证支持',
    ],
    typicalClients: '能源矿业集团、油气企业、自然资源主管部门、资源类上市公司',
  },
  {
    id: 'data-intangible',
    category: 'advisory',
    categoryLabel: '咨询与新质资产',
    title: '数据资产、知识产权与尽职调查',
    summary:
      '获评徐汇区首批“新质服务商”，结合全流程投资咨询、管理咨询与现场尽职调查体系，助力企业完成数据资源入表、专利技术作价入股与并购前资产经营风险排查。',
    regulatoryBasis: '财政部《企业数据资源相关会计处理暂行规定》及中评协数据资产指引',
    deliverables: [
      '数据资产入表前价值评估、数据质押融资及数据交易定价',
      '高价值专利组合、专有技术作价入股与侵权损害赔偿司法鉴定',
      '投资咨询（工程、经济、法律、会计、运营与资金筹措）与战略管理咨询',
      '并购与投前现场尽职调查（覆盖公司与目标资产全部经营与权属风险）',
    ],
    typicalClients: '人工智能企业、数据交易平台、大型产业集团及生物医药研发企业',
  },
  {
    id: 'performance-credit',
    category: 'advisory',
    categoryLabel: '绩效评价与资信',
    title: '财政绩效评价与企业资信评估',
    summary:
      '作为财政部预算评审中心获聘资产评估机构，覆盖预算评审及财政支出全周期绩效评价（前评价、跟踪评价与后评价）；联合立信天友开展企业合同信用评价与主体资信评级。',
    regulatoryBasis: '《全面实施预算绩效管理意见》及上海市征信管理备案规范',
    deliverables: [
      '预算评审：核查项目立项必要性、预算编制依据及成本资金合理性',
      '财政支出绩效评价：项目、部门整体、专项转移支付及政策绩效评价',
      '企业合同信用评价体系（获国家软件著作权及上海市工商局课题一等奖）',
      '企业与社会组织整体资信评级、国际货代等行业协会信用等级评估',
    ],
    typicalClients: '财政部及各级主管部门、地方城投平台、大型国企、基金会与行业协会',
  },
];

export const LANDMARK_CASES: LandmarkCase[] = [
  {
    year: '2026',
    title: '入列上海“出海后援团”及中评协特色机构全项入选',
    category: '跨境出海与行业公信力',
    metricValue: '首批与全项',
    metricLabel: '上海市企业走出去专业服务联盟及2024至2025特色名录',
    description:
      '作为首批资产评估机构成员深度参与医疗健康等产业出海研讨；连续全项入选中评协业务特色机构名录，并于2025年获授“全国文明单位”牌匾及徐汇区首批“新质服务商”称号。',
  },
  {
    year: '2017',
    title: '财政部预算评审中心千余二级项目预算评审与绩效评价',
    category: '中央财政预算评审',
    metricValue: '获聘评估机构',
    metricLabel: '四大类、五个批次、二级项目千余项',
    description:
      '作为财政部预算评审中心聘用的资产评估机构，承担规划评审、中央部门重大项目评估、预算评审和国家储备政策绩效评价工作。',
  },
  {
    year: '2004',
    title: '上汽集团与上海港务集团整体上市，中铝A股与神华H股矿权评估',
    category: '超大型资本运作',
    metricValue: '年度规模标杆',
    metricLabel: '属当年上海业内评估资产数量与规模领先项目',
    description:
      '承担上汽集团、上海港务集团整体上市核心资产评估任务；北京团队总负责人主持中铝A股上市、神华H股上市及河北宣工股份重大资产重组等重大矿业权评估项目。',
  },
  {
    year: '2000至2010',
    title: '强生集团改制及重大公共事件财产损失司法鉴证',
    category: '重大改革与司法鉴定',
    metricValue: '行业标杆',
    metricLabel: '并完成上海市3700余户与江苏13地市合同信用评价',
    description:
      '2000年强生集团改制拉开国企改制序幕；核心合伙人承担重大涉案资产处置与公共事件财产损失司法鉴定项目；立信天友建成上海市企业合同信用评价体系并推广至江苏13地市。',
  },
];

export const INSIGHT_ARTICLES: InsightArticle[] = [
  {
    id: 'outbound-alliance-2026',
    category: '立信新闻',
    date: '2026-07-29',
    readTime: '4 分钟阅读',
    title: '立信评估入列上海“出海后援团”，成为企业走出去专业服务联盟首批成员',
    excerpt:
      '立足全球视野与跨行业估值积淀，立信评估正式成为上海市企业走出去专业服务联盟首批评估机构成员，为企业海外并购、境外资产定价与跨境合规提供底层价值支撑。',
    image: OUTBOUND_IMAGE,
    imageAlt: '国际化港湾与金融中心暮色天际线，象征中国企业跨境出海与全球资产配置',
    author: '立信跨境估值研究组',
    body: [
      '随着中国企业从产品出海加速迈向产业链与资本出海，境外并购标的的真实价值核查、东道国监管准则差异以及汇率与主权风险定价，正成为决定跨境交易成败的关键环节。',
      '2026年7月，上海立信资产评估有限公司凭借深耕资本市场的复合型执业能力与国际化团队储备，正式入列上海市企业走出去专业服务联盟首批资产评估机构成员。',
      '在“评”的维度上，立信依托覆盖亚洲、欧洲、非洲、北美洲、大洋洲的协作网络对境外厂房设备、矿产资源、医疗执照及土地权益实施穿透式核验；在“估”的维度上，引入国别风险溢价（CRP）、多币种自由现金流模型以及国际评估准则（IVS）桥接机制，协助中资企业在出海决策前精准锚定投资安全边际。',
    ],
  },
  {
    id: 'healthcare-sea-2026',
    category: '专业洞察',
    date: '2026-06-29',
    readTime: '6 分钟阅读',
    title: '以专业估值护航企业出海：东南亚医疗健康产业并购的“评”与“估”',
    excerpt:
      '立信评估董事姚凌出席“2026中国医疗健康产业出海东南亚研讨会”，深度解析医院牌照、医保支付周期与研发管线在跨境交易中的估值校准方法。',
    image: EDITORIAL_STUDY_IMAGE,
    imageAlt: '上海外滩窗景前的黄铜天平、深蓝线装研究报告与印章',
    author: '姚凌（董事）',
    body: [
      '在东南亚等新兴医疗健康市场，高增长人口红利背后往往伴随着准入牌照稀缺、本地监管合规壁垒以及多元支付体系差异。',
      '传统的简单市盈率（PE）乘数往往难以反映医疗机构的真实内在价值。立信团队提出“存量合规核验加增量现金流压力测试”双轨估值框架：一方面对标的地契、医疗执业许可及设备成新率进行严格评定；另一方面针对当地商业医保报销账期、本土人才留存成本及设备迭代周期进行审慎估算。',
      '通过将评估工作前置至交易谈判早期，立信帮助买方识别隐性合规成本与潜在商誉减值风险，使估值报告真正成为企业决策的战略指南针。',
    ],
  },
  {
    id: 'cas-featured-2026',
    category: '立信新闻',
    date: '2026-06-16',
    readTime: '3 分钟阅读',
    title: '中评协2025年度特色机构披露：立信评估全项入选名录',
    excerpt:
      '继2024年度实现全满贯后，立信评估再度在中评协年度特色机构名录披露中全项入围，彰显企业价值、不动产、无形资产及绩效咨询的全谱系专业厚度。',
    author: '立信质量控制部',
    body: [
      '2026年6月，中国资产评估协会正式披露2025年度资产评估机构综合评价及特色业务机构名录。上海立信资产评估有限公司凭借稳健的执业质量、完善的内部三级复核风控体系以及领先的细分领域市场份额，再度全项入选特色机构名录。',
      '立信始终坚持做独立客观的价值锚定者。面对资本市场注册制深化与数智化转型趋势，公司持续加码数据资产评估、碳资产及生物医药管线估值研究，保持行业前列服务水准。',
    ],
  },
  {
    id: 'cas-senior-members-2025',
    category: '立信新闻',
    date: '2025-11-11',
    readTime: '3 分钟阅读',
    title: '立信评估四位专家荣膺中国资产评估协会资深会员殊荣',
    excerpt:
      '资深专家入选中评协最高荣誉梯队，业务骨干接连入选中评协高端人才与上海优秀人才班。',
    author: '立信人力资源与研究院',
    body: [
      '资产评估本质上是高度依赖人的经验判断与职业操守的智力密集型行业。2025年，立信评估四位长期深耕重大并购重组、国资监管及准则研究的专家获评中国资产评估协会资深会员。',
      '三十周年之际，公司持续完善资深合伙人传帮带、中青年高端人才专项培养与跨学科工程师协同的立体人才矩阵。',
    ],
  },
  {
    id: 'stablecoin-digital-finance',
    category: '专业洞察',
    date: '2025-08-18',
    readTime: '5 分钟阅读',
    title: '数字金融新生态下的储备资产鉴证与公允价值计量',
    excerpt:
      '探讨数字金融资产锚定机制、底层储备流动性折价及合规审计评估交叉前沿。',
    author: '立信金融估值研究中心',
    body: [
      '立信评估携手浦江创新创业云课堂开展专题分享，剖析数字金融演进背景下，底层锚定储备资产（高流动性国债、货币市场工具及链上权益）的实时核验机制与公允价值波动计量框架。',
      '面对跨链资产与新型金融工具的快速演化，资产评估师正与审计师、法律合规专家共同构建具备可验证性、透明度与压力测试能力的估值底座。',
    ],
  },
  {
    id: 'soe-new-rules-industry',
    category: '行业动态',
    date: '2024-03-12',
    readTime: '4 分钟阅读',
    title: '中央企业资产评估管理迎来新规：强化分级管理与价值尺度把控',
    excerpt:
      '聚焦央企资产评估备案与核准最新监管导向，解析重大资产转让、境外投资与科技型企业估值合规重点。',
    author: '立信研究院',
    body: [
      '国务院国资委进一步完善中央企业资产评估管理制度，对重大经济行为评估项目分级管理、评估机构选聘与专家审核质量提出更高要求。',
      '新规背景下，评估报告不仅需要满足程序完备性，更强调对交易定价合理性、无形资产与科技成果价值发现功能的实质性论证，推动国有资产保值增值与规范流转。',
    ],
  },
  {
    id: 'data-asset-activation',
    category: '行业动态',
    date: '2024-02-22',
    readTime: '5 分钟阅读',
    title: '激活数据资产价值与无形资产新通道，推进数字经济高质量发展',
    excerpt:
      '围绕财政部数据资源入表与质押融资实践，梳理确权归集与收益预测的关键路径。',
    author: '立信研究院',
    body: [
      '随着企业数据资源会计处理相关规定落地实施，数据资产正式迈入资产负债表计量视野，并与知识产权质押、作价入股共同构成无形资产价值实现的新通道。',
      '立信评估结合《数据资产评估指导意见》，通过数据血缘合规核验与多期超额收益模型，助力科创及平台型企业打通资源到资产再到资本的价值闭环。',
    ],
  },
  {
    id: 'third-party-performance-quality',
    category: '行业动态',
    date: '2024-02-22',
    readTime: '4 分钟阅读',
    title: '推动第三方绩效评价执业质量迈上新台阶',
    excerpt:
      '解读预算绩效管理对第三方评估机构独立性、指标科学性与全周期评价能力的新要求。',
    author: '立信绩效部',
    body: [
      '全面实施预算绩效管理以来，第三方机构在预算评审以及财政支出前评价、绩效跟踪评价、绩效后评价中的作用日益凸显。',
      '立信绩效评价团队严格落实“花钱必问效、无效必问责”原则，构建覆盖项目支出、部门整体、专项转移支付及政策绩效评价的标准化质量管理体系。',
    ],
  },
];

export const GOVERNANCE_STRUCTURE = {
  governanceTitle: '现代法人治理与内部风控体系',
  governanceSummary:
    '公司实行股东会、董事会、监事会和经理层权责明确、各司其职、有效制衡的法人治理结构，建立三级复核机制与《咨询业务管理制度》，并按规定提取风险基金及投保执业责任保险。',
  departments: [
    '总师室',
    '信息部',
    '行政部',
    '财务部',
    '八个核心业务部',
    '六个区域分公司',
    '三个专业子公司',
  ],
};

export const EXECUTIVE_LEADERS = [
  '杨伟暾',
  '张美灵',
  '谢岭',
  '于学滋',
  '舒英',
  '朱宏强',
  '崔建平',
  '姚凌',
];

export const DEPARTMENT_HEADS = [
  { department: '房产部', head: '应恩杰' },
  { department: '业务二部', head: '蔡源' },
  { department: '业务三部', head: '杨洋' },
  { department: '业务四部', head: '沃兆寅' },
  { department: '业务六部', head: '金燕' },
  { department: '业务七部', head: '吴克强' },
  { department: '业务九部', head: '麻俐荃' },
  { department: '绩效部', head: '贺甜' },
];

export const EXPERT_TEAM: ExpertMember[] = [
  {
    name: '张美灵',
    role: '名誉董事长、资深评估专家',
    photo: '/src/assets/images/team/zhang_meiling.jpg',
    credentials: '全国资深评估师、十佳女评估师、中评协常务理事，曾任中评协惩戒委员会主任委员及上海评协副会长',
    specialty: '上海师范大学资产管理学院兼职教授、上海仲裁委仲裁员，把关重大并购与行业准则研究',
  },
  {
    name: '于学滋',
    role: '北京分公司总经理、矿业权首席专家',
    credentials: '石油地球物理勘探高级工程师，首批资深矿业权评估师（001号），AusIMM院士，国家科技进步二等奖',
    specialty: '国际交易所认可“合资格人-CP”，主持中铝A股、神华H股矿权评估及涉矿司法专家出庭质证',
  },
  {
    name: '崔建平',
    role: '董事、深圳分公司负责人',
    credentials: '中国资产评估师、上海评协申诉维权委员会委员、上海财大与上外贸硕导',
    specialty: '擅长企业改制、上市重组、破产清算与重大涉讼及财产损失司法评估',
  },
  {
    name: '姚凌',
    role: '董事、跨境与医疗健康负责人',
    credentials: '资深资产评估师，上海市企业走出去专业服务联盟核心代表',
    specialty: '专注中国企业出海东南亚及欧美并购估值、创新药管线及大健康产业定价',
  },
  {
    name: '冯运输',
    role: '技术总工程师',
    credentials: '首席技师（电气自动化专业），国家一级建造师（机电安装专业）',
    specialty: '主导大型工业产线、电力能源装备及高端制造业重置成本与成新率技术鉴证',
  },
  {
    name: '蔡良斌',
    role: '高级项目经理、工程专家',
    credentials: '建筑环境与设备工程专业，国家二级建造师（机电工程专业）',
    specialty: '专注复杂工业园区、商业综合体工程造价核查及设备设施技术状态勘验',
  },
];

export const OFFICE_LOCATIONS: OfficeLocation[] = [
  {
    id: 'shanghai-hq',
    region: '上海总部',
    name: '上海立信资产评估有限公司',
    type: '总部',
    founded: '1996年创立（承袭1927年“立信”品牌）',
    address: '上海市浦东新区沈家弄路738号8楼',
    postcode: '200135',
    phone: '+86-21-68877288',
    fax: '+86-21-68877020',
    email: 'lixin@lixin.cn',
    highlights: '总部统筹八个业务部、总师室、信息部、行政部与财务部，国内业务遍及全国34个省市自治区，并在19个省、5个自治区及香港特别行政区拥有长期稳定合作机构。',
  },
  {
    id: 'beijing',
    region: '北京分公司',
    name: '上海立信资产评估有限公司北京分公司',
    type: '分公司',
    founded: '2016年（与北京岳海鑫源矿业咨询联合设立）',
    address: '北京市丰台区看丹街道航丰路1号院2号楼19层1913室',
    postcode: '100070',
    phone: '010-68318185 / 18611321599 / 13910219925',
    fax: '010-68318185',
    email: '315058956@qq.com',
    contactPerson: '于学滋、于鑫淼',
    leaderProfile: '副董事长、总经理于学滋，石油地球物理勘探高级工程师，首批资深矿业权评估师（001号）、AusIMM院士、“合资格人-CP”，曾获国家科技进步二等奖。',
    highlights: '深耕油气资源、压覆矿产补偿、矿山上市及境外并购咨询，同时承担财政部预算评审中心预算评审与政策绩效评价。',
  },
  {
    id: 'beijing-soe',
    region: '央企事业部',
    name: '上海立信资产评估有限公司央企事业部',
    type: '事业部',
    address: '北京市朝阳区建国路118号招商局大厦26层2602室',
    postcode: '100022',
    phone: '13911506276 / 13261292710',
    email: 'iemhyu@yeah.net',
    contactPerson: '于红梅、于洪涛',
    leaderProfile: '于红梅（20余年央企评估经验，主导中航机载、新华水利发电、中交一公局债转股、中核汇能重组等）；于洪涛（国务院国资委评审专家、第三批专家型管理人才）。',
    highlights: '专注中央企业股改上市、重大资产重组、海外并购、生物资产及无形资产评估，覆盖能源电力、军工航天、石油石化与交通物流等领域。',
  },
  {
    id: 'shenzhen',
    region: '深圳分公司',
    name: '上海立信资产评估有限公司深圳分公司',
    type: '分公司',
    founded: '2019年4月8日',
    address: '深圳市福田区深南大道2001号嘉麟豪庭B座603室',
    postcode: '518000',
    phone: '0755-23962383 / 13918082839',
    fax: '0755-82713896',
    email: 'cjp@lixin.cn',
    contactPerson: '崔建平',
    leaderProfile: '董事、负责人崔建平，上评协申诉维权委员会委员、上海市国资系统评估评审专家，上海财大与上外贸兼职硕导。',
    highlights: '辐射广东及粤港澳大湾区企业改制、上市重组、破产清算、涉讼鉴证与财务报告目的评估。',
  },
  {
    id: 'jiangsu',
    region: '江苏分公司',
    name: '上海立信资产评估有限公司江苏分公司',
    type: '分公司',
    founded: '2011年8月18日',
    address: '江苏省南京市江北新区望江路5号新金融科技园7号楼3至4楼',
    postcode: '210000',
    phone: '025-58177001',
    fax: '025-58170661',
    email: 'lxjsfgs@163.com',
    contactPerson: '严文平',
    leaderProfile: '负责人严文平，中国资产评估师、中国注册会计师，服务江苏有线、海达股份、上海医药、徐工机械、协鑫集成等客户。',
    highlights: '具备江苏省财政厅资产评估执业资格、江苏省国资企业评估资格与江苏省司法评估资格，覆盖重组、股改、限售股、租金与损失评估。',
  },
  {
    id: 'jiangsu-office',
    region: '江苏办事处',
    name: '上海立信资产评估有限公司江苏办事处',
    type: '办事处',
    address: '南京市建邺区嘉陵江东街50号康缘智汇港A座14楼1405',
    postcode: '210019',
    phone: '13505182046',
    email: '84336220@qq.com',
    contactPerson: '侍志华',
    leaderProfile: '负责人侍志华，CPV/CPA，1999年起从业，南京市国资委评审专家；主导沙钢集团、南京中央集团、井神盐化等改制重组项目。',
    highlights: '贴近南京及苏中大型国企、产业基金与上市公司，提供并购重组、增资扩股及重大资产评审支持。',
  },
  {
    id: 'hubei',
    region: '湖北分公司',
    name: '上海立信资产评估有限公司湖北分公司',
    type: '分公司',
    address: '武汉市武昌区水果湖街道中北路86号汉街总部国际B座2902室',
    postcode: '430077',
    phone: '027-88061837',
    fax: '027-88061837',
    email: 'lzl@lixin.cn',
    contactPerson: '骆自玲',
    leaderProfile: '负责人骆自玲，第三批资产评估行业领军人才、上评协教育培训委委员、证券检查专家库成员，服务沃森生物、上汽、上海电气、台基股份等。',
    highlights: '立足武汉辐射华中地区，主导重大股权收购、商誉减值测试及国资评估自律检查协同。',
  },
  {
    id: 'ningbo',
    region: '宁波立信',
    name: '宁波立信资产评估有限公司',
    type: '子公司',
    founded: '2017年1月（注册资本100万元）',
    address: '浙江省宁波市江东北路317号和丰创意广场和庭楼6楼601室',
    postcode: '315040',
    phone: '0574-87080357',
    fax: '0574-87080356',
    email: 'nblxpg@126.com',
    contactPerson: '卓剑华',
    leaderProfile: '负责人卓剑华（1991年起从业），中国资产评估协会资深会员、宁波市资产评估协会理事、惩戒委员会副主任。',
    highlights: '完成宁波港吉码头PPA、浙江省海港投资运营集团（宁波航运交易所）增资扩股、宁波商业银行与宁波港集团等重大评估项目。',
  },
];

export const GROUP_AFFILIATES = [
  {
    name: '中城联行（上海）房地产土地评估有限公司',
    credentials: '房地产估价一级资质、上海市规划和自然资源局土地估价备案',
    focus:
      '业务覆盖房地产及土地使用权交易、抵押、涉税、征收补偿、租赁、出让、司法、保险及财务报告目的评估与咨询，年均承接超500个项目、总价值逾千亿元。',
  },
  {
    name: '上海立信投资咨询有限公司',
    credentials: '完善风控管理制度、风险基金与执业责任险',
    focus:
      '集投资咨询、管理咨询、现场尽职调查与绩效评价于一体，已为数十家大型企业提供改制上市与并购战略方案，为数百家机构提供咨询与商业征信服务。',
  },
  {
    name: '上海立信天友资信评估有限公司',
    credentials: '2002年4月成立，上海市征信机构登记、合同信用评价资质',
    focus:
      '上海市信用服务行业协会理事单位、上海市合同信用促进会副会长单位、上海市科技企业；自主研发合同信用评价体系，累计评级上海3700余户及江苏13地市企业。',
  },
];

export const REVENUE_SERIES = [
  { year: '2011', value: 5878 },
  { year: '2012', value: 6012 },
  { year: '2013', value: 9038 },
  { year: '2014', value: 10128 },
  { year: '2015', value: 15468 },
  { year: '2016', value: 16281 },
  { year: '2017', value: 17546 },
  { year: '2018', value: 18329 },
  { year: '2019', value: 24432 },
  { year: '2020', value: 29478 },
  { year: '2021', value: 32177 },
  { year: '2022', value: 28060 },
  { year: '2023', value: 27672 },
  { year: '2024', value: 28021 },
  { year: '2025', value: 25443 },
];

export const TALENT_STRUCTURE = {
  totalCredentials: 186,
  credentialsBreakdown: [
    { label: '资产评估师', pct: 70 },
    { label: '房地产估价师', pct: 11 },
    { label: '会计师', pct: 11 },
    { label: '土地估价师', pct: 4 },
    { label: '高级职称', pct: 4 },
  ],
  educationBreakdown: [
    { label: '本科学历', pct: 57 },
    { label: '硕士及以上学历', pct: 28 },
    { label: '其他学历', pct: 15 },
  ],
};

export const QUALITY_CONTROL_PILLARS = [
  {
    index: '01',
    title: '健全的项目流程管理体系',
    description:
      '自成立起高度重视项目管理，将标准流程作为项目风险控制和评估质量提升的基础，覆盖立项、勘验、建模、审核与归档全周期。',
  },
  {
    index: '02',
    title: 'ISO9001 品质管理体系',
    description:
      '1998年在行业中率先建立ISO9001品质管理体系并通过香港品质保证局认证，严格执行内部管理与评估报告质量控制标准。',
  },
  {
    index: '03',
    title: '完善的三级审核与打分机制',
    description:
      '项目经理负责一级审核，总评估师负责二级审核，法定代表人负责三级终审；依据《评估报告打分依据》《工作底稿评分标准》开展客观评分。',
  },
];

export const OVERSEAS_COVERAGE = {
  summary: '已完成全球6大洲39个国家的数百项评估及咨询项目，并于2017年在欧盟与俄罗斯完成“立信”商标注册。',
  regions: [
    { continent: '北美洲', countries: '加拿大、美国' },
    { continent: '南美洲', countries: '秘鲁、智利、委内瑞拉、巴西' },
    { continent: '非洲', countries: '埃及、南非、坦桑尼亚、赞比亚、尼日尔、加蓬、几内亚、几内亚比绍、阿尔及利亚' },
    { continent: '欧洲', countries: '冰岛、捷克、英国、德国、比利时、俄罗斯' },
    { continent: '亚洲', countries: '蒙古、朝鲜、韩国、日本、越南、老挝、柬埔寨、缅甸、新加坡、印度尼西亚、印度、巴基斯坦、哈萨克斯坦、塔吉克斯坦、以色列、土耳其' },
    { continent: '大洋洲', countries: '澳大利亚、巴布亚新几内亚' },
  ],
  classicCases: [
    {
      year: '港口基础设施',
      title: '上海国际港务集团 · 比利时泽布吕赫港口评估',
      detail: '受上港集团委托赴比利时开展世界著名港口调研与评估，结果获港务局与境外机构一致认可。',
    },
    {
      year: '2016',
      title: '宣化工程机械 · 收购南非最大单体铜矿（帕拉博拉铜矿）',
      detail: '评估采矿权并无条件通过证监会重大资产重组审核，获《新财富》当年“海外最佳并购项目”。',
    },
    {
      year: '2019',
      title: '韦尔股份 · 发行股份收购北京豪威（全球半导体集团）',
      detail: '覆盖美国、新加坡、中国及台湾地区多法域资产，于证监会并购重组委第21次会议顺利通过。',
    },
  ],
};

export const FINANCIAL_REPORTING_CASES = [
  {
    category: '合并对价分摊（PPA）',
    headline: '某上市医药集团 5,600万元 收购健康信息平台 80% 股权',
    metric: '增值约 14 倍',
    detail: '识别原账外软件著作权等可辨认无形资产并公允计量，满足上市公司2021年财务报告合并对价分摊需求。',
  },
  {
    category: '金融工具公允价值计量',
    headline: '上海某国有集团 10 项医药与集成电路股权投资',
    metric: '估价 9.4 亿元',
    detail: '涵盖可转债、优先股、受限制股份及嵌入式衍生工具，为大型国企财报编制提供严谨公允价值参考。',
  },
  {
    category: '资产（商誉）减值测试',
    headline: '某深交所主板上市铁矿企业（2021年5月IPO）矿区资产组减值',
    metric: 'CAS 8 联合测试',
    detail: '针对IPO申报期部分矿区停工停产减值迹象，组建矿业权评估师与资产评估师复合团队完成可收回金额测算。',
  },
  {
    category: '股份支付评估（CAS 11）',
    headline: '某车规级芯片设计独角兽企业限制性股权激励公允价值',
    metric: 'OPM 分配模型',
    detail: '先测算股东全部权益价值，再据融资条款构建股权价值分摊模型并作流动性折扣调整，核定授予日公允价值。',
  },
];

export const DATA_ASSET_STEPS = [
  { step: '01', title: '数据管理制度建设', desc: '联合治理机构、律所与会计所，明确数据资源、数据资产及数据产品登记、维护与监控流程。' },
  { step: '02', title: '数据资源开发利用', desc: '厘清权利类型，区分与认定企业持有的数据资源与产品，预估场景化开发利用后的经济价值。' },
  { step: '03', title: '数据资产入表计量', desc: '出具入表咨询方案、场景营运变现方案、价值分析报告、质量评价、PPA及减值测试报告。' },
  { step: '04', title: '数据资产价值评估', desc: '灵活选用成本法、收益法及市场法，覆盖交易可行性论证、侵权损失、司法处置与企业清算。' },
  { step: '05', title: '数据资产交易支持', desc: '服务转让购买、授权许可与作价出资，辅助交易谈判实现数据资产合理定价。' },
  { step: '06', title: '数据资产资本化运作', desc: '协助企业推进数据资产质押、证券化、数据信托与数据征信等创新融资渠道。' },
];

export const MAJOR_CLIENTS = [
  '中国石油', '中国石化', '中国海油', '中国五矿', '中国铝业', '中国交建', '中国铁建', '中国建材',
  '中国诚通', '中国西电', '中国华能', '中国华电', '中国大唐', '国家电投', '中国核工业', '中国兵器',
  '中国中车', '中国铁物', '中国宝武', '招商局集团', '中远海运', '国药集团', '华润集团', '新兴际华',
  '中国一汽', '上汽集团', '上海港务', '中煤集团', '神华集团', '中信集团', '中国平安', '联想集团',
  '韦尔股份', 'IBM', '壳牌石油', '通用电气', '大众汽车', '索尼', '三菱', '东芝',
];

export const INDUSTRY_CONTRIBUTIONS = [
  { year: '2025', item: '主持参与上评协《上海市资产评估执业典型案例解析与合规性提升路径》《上海市中小型资产评估机构治理与合规（含内控）提升管理》等课题。' },
  { year: '2024', item: '主持《数据资产化的若干问题研究》《上海市国有企业价值管理分析评价研究》等课题；受中评协委托负责《国际评估准则》翻译工作。' },
  { year: '2023', item: '主持《国有企业基金份额估值方法体系与数字化估值系统建设》《国有资本经营预算绩效指标体系研究》等课题。' },
  { year: '2022', item: '负责起草《上海市国有企业非金融不良资产估值指引》《上海国有老字号品牌估值指引（试行）》等规范性文件。' },
  { year: '2021', item: '主持上海市国资委委托《国资评估项目实务问答》《国资评估审核清单》；编写高校教材《资产评估模拟实验案例》。' },
  { year: '2020', item: '主持上海资产评估协会委托《发挥资产评估行业在财会监督管理工作中的作用》课题。' },
  { year: '2017', item: '负责中评协《知识产权资产评估指南讲解》《资产评估档案准则讲解》编写工作。' },
  { year: '2016', item: '参与《中国矿业权评估准则》修订工作。' },
  { year: '2014至2015', item: '负责中评协《知识产权资产评估指南》起草及绩效评价协会《绩效评价共性指标体系》课题。' },
  { year: '2008至2023', item: '持续参与全国资产评估报告准则编写，主持全国资产评估工作底稿准则及细化编写工作。' },
  { year: '2004至2012', item: '参与编写《中国矿业权评估指南》（2004版）、审核《矿业权评估参数确定指导意见》及财政部《知识产权质押融资评估案例比较研究》。' },
];

export const HONOR_TIMELINE = [
  { year: '2025', event: '荣膺“全国文明单位”荣誉称号；正式加入国际评估准则理事会（IVSC）。' },
  { year: '2023', event: '连续第3年名列上海国资委“上海市企业国有资产评估项目参与机构执业质量综合评价”榜首。' },
  { year: '2021', event: '连续第5次被上海市政府认定为“上海市文明单位”；中评协综合评价业务收入第8名、总部第5名。' },
  { year: '2019', event: '成为上海证券交易所首批评估专家成员单位。' },
  { year: '2018', event: '被中华全国总工会授予“模范职工小家”荣誉称号。' },
  { year: '2016', event: '公司注册商标连续9年被上海市工商局认定为“著名商标”。' },
  { year: '2015', event: '被中华全国妇女联合会授予“巾帼文明岗”荣誉称号。' },
  { year: '2014', event: '荣获上海市“诚信创建单位”称号；年业务收入突破1亿元。' },
  { year: '2012', event: '公司党总支被上海市委评为“上海市创先争优先进基层党组织”。' },
];

export const CHAIRMAN_PROFILE = {
  name: '杨伟暾',
  title: '上海立信资产评估有限公司董事长',
  photo: '/src/assets/images/team/yang_weitun_full.jpg',
  credentials: '管理学硕士 · 上海市徐汇区人大代表 · AAIA / FCPA · 首批领军人才',
  paragraphs: [
    '管理学硕士。上海市徐汇区人大代表。中国资产评估师，中国土地估价师，高级经济师，中国并购交易师，国际会计师（AAIA），国际法务会计师（FCPA）。',
    '资产评估行业首批领军人才，荣获中国资产评估协会颁发的“新时代资产评估行业优秀建设者”称号。担任中国资产评估协会常务理事，中国资产评估协会惩戒委员会委员，中国资产评估协会绩效评价专业委员会副主任委员，中国资产评估协会知识产权无形资产评估专业委员会委员，中国资产评估协会文化艺术品评估专业委员会委员。上海市资产评估协会副会长，上海市资产评估协会惩戒委员会主任委员，上海市咨询业行业协会副会长，上海科技成果转化促进会副会长，上海市合同信用促进会副会长，上海科技企业联合会副会长，上海市党外知识分子联谊会常务理事，上海市徐汇区工商联合会执行委员，上海市新的社会阶层人士联谊会理事，上海信用行业协会常务理事。兼任复旦大学、上海财经大学、上海对外经贸大学、中南财经政法大学评估专业硕士校外导师。',
    '杨伟暾先生是企业价值评估和无形资产评估的专家。他曾多次负责、参与重大项目的资产评估，项目涉及企业改制，企业上市和重大资产重组，中外合资合作，企业收购兼并，担保抵押等多种经济行为。同时他还参与了中国资产评估协会无形资产评估准则，专利指导意见，工作底稿准则及工作底稿推荐格式，上海市知识产权质押评估等规范性文件的编制工作。',
  ],
};

export const BOARD_PROFILES = [
  {
    name: '杨伟暾',
    title: '董事长',
    photo: '/src/assets/images/team/yang_weitun_full.jpg',
    credentials: '管理学硕士 · 徐汇区人大代表 · AAIA / FCPA · 首批领军人才',
    summary: '中国资产评估协会常务理事、上海市资产评估协会副会长、“新时代资产评估行业优秀建设者”，兼任复旦大学、上海财经大学等校外导师，参与多项无形资产准则与知识产权质押文件编制。',
  },
  {
    name: '于学滋',
    title: '副董事长 / 北京分公司负责人',
    photo: '/src/assets/images/team/yu_xuezi.jpg',
    credentials: '高级工程师 · 001号资深矿权专家 · AusIMM院士 / CP',
    summary: '石油系统工作30年，曾获国家科技进步二等奖；20余年矿业权评估经验，主持中铝A股、神华H股及河北宣工重组等重大矿权项目，参与修订《中国矿业权评估准则》。',
  },
  {
    name: '谢岭',
    title: '董事、总裁 / 党总支副书记',
    photo: '/src/assets/images/team/xie_ling.jpg',
    credentials: '工商管理硕士 · AAIA / FCPA · 原证监会第12/13届主板发审委专职委员',
    summary: '中评协准则技术委及企业价值评估专委会委员，上评协专业技术委副主任委员；曾获“全国首届金牌会员”与第二届“全国十佳青年评估师”。',
  },
  {
    name: '舒英',
    title: '董事、常务副总裁 / 党总支书记',
    photo: '/src/assets/images/team/shu_ying.jpg',
    credentials: '应用数学硕士 · 第二批领军人才 · 中评协数据资产评估专委会副主任',
    summary: '上海市第十五次妇女代表大会代表，上海市国资系统评估评审专家；曾获上海市社会系统五一劳动奖章，带领团队获评“全国巾帼文明岗”。',
  },
  {
    name: '朱宏强',
    title: '董事、副总裁 / 首席评估师',
    photo: '/src/assets/images/team/zhu_hongqiang.jpg',
    credentials: '中国资产评估师 · 首批领军人才 · 上海市首届优秀青年评估师',
    summary: '中评协以财务报告为目的资产评估专委会委员、上评协机构治理委副主任委员；从业20余年，主持多项大型企业改制上市与并购重组项目。',
  },
  {
    name: '崔建平',
    title: '董事 / 深圳分公司负责人',
    photo: '/src/assets/images/team/cui_jianping.jpg',
    credentials: '中国资产评估师 · 上评协申诉维权委委员 · 上财及上外贸兼职硕导',
    summary: '擅长改制、重组、破产与涉讼评估，曾负责多项沪上重大公共事件财产损失与涉案资产司法评估项目。',
  },
  {
    name: '姚凌',
    title: '董事',
    photo: '/src/assets/images/team/yao_ling.jpg',
    credentials: '会计学硕士 · 第三批高端人才 · 中评协信息化委员会委员',
    summary: '长期深耕科创、金融与无形资产领域，参与信泰人寿、上汽重组、沃森生物、盛美半导体（首例美股分拆科创板上市）等重大项目。',
  },
];

export const REGIONAL_LEADERS = [
  { name: '于红梅', role: '北京央企事业部负责人', photo: '/src/assets/images/team/yu_hongmei.jpg', bio: '20余年央企评估经验，主导中航机载增资、新华水利发电增资扩股、中交一公局债转股、中核汇能重组等项目。' },
  { name: '于洪涛', role: '北京央企事业部负责人', photo: '/src/assets/images/team/yu_hongtao.jpg', bio: '国务院国资委评审专家、第三批专家型管理人才、第二批领军人才、清华大学第六期评估高研班学员。' },
  { name: '骆自玲', role: '湖北分公司负责人', photo: '/src/assets/images/team/luo_ziling.jpg', bio: '第三批行业领军人才、上评协教育培训委委员，服务沃森生物、上汽、上海电气、巨星国际及台基股份等。' },
  { name: '严文平', role: '江苏分公司负责人', photo: '/src/assets/images/team/yan_wenping.jpg', bio: 'CPV/CPA，江苏评估高端班学员，服务江苏有线、海达股份、上海医药、南京医药、徐工机械、协鑫集成等。' },
  { name: '侍志华', role: '江苏办事处负责人', photo: '/src/assets/images/team/shi_zhihua.jpg', bio: 'CPV/CPA，1999年起执业，南京市国资委评审专家，主持沙钢集团、南京中央集团、井神盐化等改制重组。' },
  { name: '卓剑华', role: '宁波立信负责人', photo: '/src/assets/images/team/zhuo_jianhua.jpg', bio: '1991年起执业，中评协资深会员、宁波市评协理事及惩戒委副主任，主导宁波港吉码头PPA等重大项目。' },
];

export const CAREER_OPENINGS: CareerOpening[] = [
  {
    id: 'senior-manager',
    title: '高级业务经理',
    locations: '上海、北京',
    headcount: '若干',
    summary: '独立带领复杂及大中型证券、国资或跨境评估项目，承担技术攻坚与团队管理带教。',
    qualifications: [
      '本科及以上学历，资产评估、会计、财务管理、工程、设备或房地产相关专业（工科与经管复合背景优先）',
      '持有资产评估师执业资格5年以上，具备5年及以上扎实实务经验，年龄45周岁以下',
      '曾参与行业课题研究、担任国资委及央企审核专家或行业智库专家者优先考虑',
    ],
    responsibilities: [
      '独立负责大中型及复杂评估项目全流程推进与合规把控',
      '解决业务技术难题，清晰识别重大估值风险并提出解决方案',
      '协助部门经理凝聚团队，整合专业互补力量，传承立信专业文化',
    ],
  },
  {
    id: 'business-manager',
    title: '业务经理',
    locations: '上海、北京',
    headcount: '若干',
    summary: '主导或核心参与中大型评估项目现场作业、模型搭建及新人一对一带教培养。',
    qualifications: [
      '本科及以上学历，资产评估、会计、财务管理、工程、设备、房地产等相关专业（复合背景优先）',
      '持有资产评估师执业资格3年以上，具备3年及以上资产评估从业经验，年龄40周岁以下',
      '具备严谨的合规意识、优秀的沟通协调与抗压出差能力',
    ],
    responsibilities: [
      '独立承担大中型评估项目现场清查、底稿编制与估值测算',
      '参与新人带教辅导，提升团队知识储备与实务执行效率',
      '配合部门经理与高级业务经理完成跨专业项目协调任务',
    ],
  },
  {
    id: 'valuation-associate',
    title: '评估助理（含实习留用）',
    locations: '上海、北京',
    headcount: '若干',
    summary: '面向经管与工科优秀应届生开放，配备资深带教老师一对一辅导成长。',
    qualifications: [
      '资产评估、会计、金融、财务管理、工程、设备、房地产等相关专业本科及以上应届毕业生',
      '专业课程成绩优良，曾获专业级或以上奖学金者优先',
      '诚实正直、具备良好学习适应能力、团队精神及沟通表达能力',
    ],
    responsibilities: [
      '参与资产现场盘点、财务与产权资料收集核对及底稿整理',
      '协助搭建财务预测与市场可比估值基础模型',
      '在资深评估师一对一指导下系统掌握各行业评估实务规范',
    ],
  },
  {
    id: 'performance-associate',
    title: '咨询助理（绩效评价）',
    locations: '上海、北京',
    headcount: '若干',
    summary: '专注政府预算评审、财政支出绩效评价与公共项目投融资咨询研究。',
    qualifications: [
      '财政学（绩效评价方向）、经济、金融、项目管理、财务管理等相关专业本科及以上应届毕业生',
      '具备突出的逻辑分析与公文写作功底，熟练应用数据分析与办公软件',
      '责任心强，能适应项目调研及阶段性出差',
    ],
    responsibilities: [
      '协助开展财政资金预算评审与前评价、跟踪评价、后评价调研',
      '梳理项目投入产出指标体系，撰写绩效评价分析报告初稿',
      '参与投融资可行性研究及专项政策评价课题支持',
    ],
  },
];

export const CAREER_GROWTH_SYSTEM = {
  promotionPath: ['评估或咨询助理', '业务经理', '高级业务经理', '部长助理', '业务部部长'],
  trainingHighlights: [
    '一对一带教机制：每位新人配备专业能力突出的资深业务骨干专职辅导',
    '多维专业培训：内部专家授课、外聘专家讲座、主题沙龙与案例研讨会',
    '行业高端输送：择优推荐中评协高端人才班及上海市优秀评估人才专项培养',
    '完善薪酬福利：五险一金、通讯补贴、带薪年假、年度体检及节日生日关怀',
  ],
  hrContacts: '刘女士、朱女士',
  hrEmails: ['liujue@lixin.cn', 'zhuchengyan@lixin.cn'],
  hqAddress: '上海市浦东新区沈家弄路738号8楼',
};

export type TeamSpecialtyId =
  | 'all'
  | 'ma'
  | 'mining'
  | 'data-ip'
  | 'soe'
  | 'outbound'
  | 'judicial';

export const TEAM_SPECIALTY_OPTIONS: { id: TeamSpecialtyId; label: string }[] = [
  { id: 'all', label: '全部专业线' },
  { id: 'ma', label: '并购与财报目的' },
  { id: 'mining', label: '矿业权与工程勘验' },
  { id: 'data-ip', label: '数据与知识产权' },
  { id: 'soe', label: '国资改革与央企' },
  { id: 'outbound', label: '跨境出海与IVS' },
  { id: 'judicial', label: '司法鉴定与破产' },
];

export const TEAM_SPECIALTY_MAP: Record<string, TeamSpecialtyId[]> = {
  张美灵: ['ma', 'judicial', 'soe'],
  杨伟暾: ['data-ip', 'soe', 'outbound'],
  于学滋: ['mining', 'outbound', 'judicial'],
  谢岭: ['ma', 'outbound'],
  舒英: ['data-ip', 'soe'],
  朱宏强: ['ma', 'soe'],
  崔建平: ['ma', 'judicial'],
  姚凌: ['ma', 'data-ip', 'outbound'],
  于红梅: ['soe', 'outbound', 'ma'],
  于洪涛: ['soe', 'outbound'],
  骆自玲: ['ma', 'soe'],
  严文平: ['ma', 'soe', 'judicial'],
  侍志华: ['soe', 'ma'],
  卓剑华: ['ma'],
  冯运输: ['mining'],
  蔡良斌: ['mining'],
};

export const EXPERT_NEEDS = [
  {
    title: '企业并购与重组', name: '姚凌', specialty: 'ma', topic: '企业价值',
    en: { name: 'Yao Ling', title: 'Mergers and restructuring', experience: 'Worked on SAIC Motor’s restructuring and Walvax Biotechnology’s acquisition of assets through a share issue.' },
    experience: '参与上汽集团资产重组、沃森生物发行股份购买资产等项目。',
  },
  {
    title: '境外投资与并购', name: '于洪涛', specialty: 'outbound', topic: '跨境出海',
    en: { name: 'Yu Hongtao', title: 'Cross-border investment', experience: 'Values businesses for overseas acquisitions, public listings and major corporate restructurings.' },
    experience: '长期负责大型企业海外并购、股改上市及重大资产重组评估。',
  },
  {
    title: '矿业权评估', name: '于学滋', specialty: 'mining', topic: '矿业权',
    en: { name: 'Yu Xuezi', title: 'Mining rights', experience: 'Led mining rights valuations for the listings of Chalco in Shanghai and China Shenhua in Hong Kong.' },
    experience: '主持中铝 A 股、神华 H 股上市相关矿业权评估项目。',
  },
  {
    title: '商誉减值测试', name: '骆自玲', specialty: 'ma', topic: '企业价值',
    en: { name: 'Luo Ziling', title: 'Goodwill impairment', experience: 'Helped develop standard working papers for goodwill impairment testing and has valued major equity acquisitions.' },
    experience: '参与制定商誉减值测试评估标准底稿，具有重大股权收购评估经验。',
  },
  {
    title: '数据资产评估', name: '舒英', specialty: 'data-ip', topic: '数据资产',
    en: { name: 'Shu Ying', title: 'Data assets', experience: 'Deputy chair of the China Appraisal Society’s professional committee on data asset valuation.' },
    experience: '中国资产评估协会数据资产评估专业委员会副主任委员。',
  },
  {
    title: '央企资产评估', name: '于红梅', specialty: 'soe', topic: '国资改革',
    en: { name: 'Yu Hongmei', title: 'State-owned enterprises', experience: 'Has worked on valuations for central state-owned enterprises for over 20 years.' },
    experience: '从事中央企业资产评估工作二十余年，负责北京央企事业部工作。',
  },
] satisfies { title: string; name: string; specialty: TeamSpecialtyId; topic: string; experience: string; en: { name: string; title: string; experience: string } }[];

export const PRACTICE_TO_SPECIALTY: Record<string, TeamSpecialtyId> = {
  'enterprise-valuation': 'ma',
  'outbound-valuation': 'outbound',
  'real-estate-land': 'all',
  'mining-resources': 'mining',
  'data-intangible': 'data-ip',
  'performance-credit': 'soe',
};

export interface EconomicBehaviorRoute {
  id: string;
  label: string;
  basis: string;
  targetPage: 'practices' | 'about' | 'contact';
  query: Record<string, string>;
}

export const ECONOMIC_BEHAVIOR_ROUTES: EconomicBehaviorRoute[] = [
  {
    id: 'ipo-ma',
    label: '并购重组与 IPO',
    basis: '证券期货评估资质',
    targetPage: 'practices',
    query: { id: 'enterprise-valuation' },
  },
  {
    id: 'soe-filing',
    label: '国资备案与改制',
    basis: '2021–2023年国资质量榜首',
    targetPage: 'about',
    query: { tab: 'profile', scenario: 'soe-judicial' },
  },
  {
    id: 'ppa-impairment',
    label: '商誉减值与 PPA',
    basis: 'CAS 8 / CAS 11 财报目的',
    targetPage: 'practices',
    query: { id: 'enterprise-valuation', section: 'financial-reporting' },
  },
  {
    id: 'mining',
    label: '矿业权与自然资源',
    basis: '沪上少数矿权资质',
    targetPage: 'practices',
    query: { id: 'mining-resources' },
  },
  {
    id: 'data-asset',
    label: '数据资产入表',
    basis: '上海数交所数商会员',
    targetPage: 'practices',
    query: { id: 'data-intangible' },
  },
  {
    id: 'judicial',
    label: '涉讼司法鉴定',
    basis: '法院委托与出庭质证',
    targetPage: 'contact',
    query: { topic: '国资改革与司法鉴证评估' },
  },
];

export const VERIFICATION_CONTACTS = [
  {
    line: '证券业务 / 综合业务与报告核验',
    lead: '上海总部总机（质量管理与档案部门）',
    phone: '+86-21-68877288',
    email: 'lixin@lixin.cn',
  },
  {
    line: '矿业权、油气资源与财政预算评审',
    lead: '于学滋 / 于鑫淼（北京分公司）',
    phone: '010-68318185',
    email: '315058956@qq.com',
  },
  {
    line: '中央企业重组与海外并购',
    lead: '于红梅 / 于洪涛（北京央企事业部）',
    phone: '13911506276',
    email: 'iemhyu@yeah.net',
  },
  {
    line: '大湾区改制、破产清算与涉讼评估',
    lead: '崔建平（深圳分公司）',
    phone: '0755-23962383 / 13918082839',
    email: 'cjp@lixin.cn',
  },
  {
    line: '江苏国资与司法评估业务',
    lead: '严文平（江苏分公司）',
    phone: '025-58177001',
    email: 'lxjsfgs@163.com',
  },
  {
    line: '华中并购重组与商誉减值测试',
    lead: '骆自玲（湖北分公司）',
    phone: '027-88061837',
    email: 'lzl@lixin.cn',
  },
];

export type CaseIndustryId =
  | 'all'
  | 'semiconductor'
  | 'energy'
  | 'healthcare'
  | 'infrastructure'
  | 'public';

export type CaseBehaviorId =
  | 'all'
  | 'soe-ipo'
  | 'outbound'
  | 'financial-reporting'
  | 'mining'
  | 'judicial'
  | 'fiscal-credit';

export interface LibraryCase {
  id: string;
  year: string;
  title: string;
  metricValue: string;
  metricLabel: string;
  description: string;
  industries: Exclude<CaseIndustryId, 'all'>[];
  behaviors: Exclude<CaseBehaviorId, 'all'>[];
  sourceTag: string;
  actionLabel: string;
  targetPage: 'practices' | 'about' | 'contact' | 'members';
  query: Record<string, string>;
}

export const CASE_INDUSTRY_OPTIONS: { id: CaseIndustryId; label: string }[] = [
  { id: 'all', label: '全部行业' },
  { id: 'semiconductor', label: '半导体与硬科技' },
  { id: 'energy', label: '能源与矿产资源' },
  { id: 'healthcare', label: '医药与大健康' },
  { id: 'infrastructure', label: '港口与基础设施' },
  { id: 'public', label: '综合与公共服务' },
];

export const CASE_BEHAVIOR_OPTIONS: { id: CaseBehaviorId; label: string }[] = [
  { id: 'all', label: '全部经济行为' },
  { id: 'soe-ipo', label: '国资改制与上市' },
  { id: 'outbound', label: '跨境出海与并购' },
  { id: 'financial-reporting', label: '财报目的与估值' },
  { id: 'mining', label: '矿业权与资源' },
  { id: 'judicial', label: '司法鉴定与改革' },
  { id: 'fiscal-credit', label: '财政评审与信用' },
];

export const CASE_LIBRARY: LibraryCase[] = [
  {
    id: 'outbound-alliance-2026',
    year: '2026',
    title: '入列上海“出海后援团”及中评协特色机构全项入选',
    metricValue: '首批与全项',
    metricLabel: '上海市企业走出去专业服务联盟 · 2024至2025特色名录',
    description:
      '作为首批资产评估机构成员深度参与医疗健康等产业出海研讨；连续全项入选中评协业务特色机构名录，2025年获授“全国文明单位”牌匾及徐汇区首批“新质服务商”称号。',
    industries: ['healthcare', 'public'],
    behaviors: ['outbound'],
    sourceTag: '跨境出海',
    actionLabel: '查看跨境估值能力',
    targetPage: 'practices',
    query: { id: 'outbound-valuation' },
  },
  {
    id: 'ppa-pharma-2021',
    year: '2021',
    title: '某上市医药集团 5,600万元 收购健康信息平台 80% 股权',
    metricValue: '增值约 14 倍',
    metricLabel: '合并对价分摊（PPA） · 可辨认无形资产识别',
    description:
      '识别原账外软件著作权等可辨认无形资产并公允计量，满足上市公司2021年财务报告合并对价分摊需求。',
    industries: ['healthcare'],
    behaviors: ['financial-reporting'],
    sourceTag: '财报目的评估',
    actionLabel: '了解财报评估服务',
    targetPage: 'practices',
    query: { id: 'enterprise-valuation' },
  },
  {
    id: 'iron-ore-impairment-2021',
    year: '2021',
    title: '某深交所主板上市铁矿企业（2021年5月IPO）矿区资产组减值',
    metricValue: 'CAS 8 联合测试',
    metricLabel: '矿业权与资产评估复合团队可收回金额测算',
    description:
      '针对IPO申报期部分矿区停工停产减值迹象，组建矿业权评估师与资产评估师复合团队完成可收回金额测算。',
    industries: ['energy'],
    behaviors: ['financial-reporting', 'mining'],
    sourceTag: '减值测试 / 矿权',
    actionLabel: '了解矿业权评估',
    targetPage: 'practices',
    query: { id: 'mining-resources' },
  },
  {
    id: 'weil-omnivision-2019',
    year: '2019',
    title: '韦尔股份发行股份收购北京豪威（全球半导体集团）',
    metricValue: '多法域并购',
    metricLabel: '证监会并购重组委第21次会议顺利通过',
    description:
      '覆盖美国、新加坡、中国及台湾地区多法域半导体资产，完成跨境资产清查与估值桥接并顺利通过重大资产重组审核。',
    industries: ['semiconductor'],
    behaviors: ['outbound', 'soe-ipo'],
    sourceTag: '跨境重大重组',
    actionLabel: '查看跨境估值能力',
    targetPage: 'practices',
    query: { id: 'outbound-valuation' },
  },
  {
    id: 'mof-budget-2017',
    year: '2017',
    title: '财政部预算评审中心千余二级项目预算评审与绩效评价',
    metricValue: '获聘评估机构',
    metricLabel: '四大类 · 五个批次 · 二级项目千余项',
    description:
      '作为财政部预算评审中心聘用的资产评估机构，承担规划评审、中央部门重大项目评估、预算评审和国家储备政策绩效评价工作。',
    industries: ['public'],
    behaviors: ['fiscal-credit'],
    sourceTag: '中央财政评审',
    actionLabel: '了解绩效与资信',
    targetPage: 'practices',
    query: { id: 'performance-credit' },
  },
  {
    id: 'palabora-copper-2016',
    year: '2016',
    title: '宣化工程机械收购南非最大单体铜矿（帕拉博拉铜矿）',
    metricValue: '海外最佳并购',
    metricLabel: '《新财富》当年“海外最佳并购项目” · 无条件通过',
    description:
      '完成南非大型采矿权跨境尽职勘验与估值，无条件通过证监会重大资产重组审核，获评资本市场年度海外标杆交易。',
    industries: ['energy'],
    behaviors: ['outbound', 'mining'],
    sourceTag: '境外矿权并购',
    actionLabel: '了解矿业权评估',
    targetPage: 'practices',
    query: { id: 'mining-resources' },
  },
  {
    id: 'saic-sipg-2004',
    year: '2004',
    title: '上汽集团与上海港务集团整体上市，中铝A股与神华H股矿权评估',
    metricValue: '年度规模标杆',
    metricLabel: '属当年上海业内评估资产数量与规模领先项目',
    description:
      '承担上汽集团、上海港务集团整体上市核心资产评估任务；北京团队总负责人主持中铝A股上市、神华H股上市及河北宣工重大资产重组等矿业权评估项目。',
    industries: ['infrastructure', 'energy'],
    behaviors: ['soe-ipo', 'mining'],
    sourceTag: '超大型资本运作',
    actionLabel: '查看矿权与工程专家',
    targetPage: 'about',
    query: { tab: 'team', specialty: 'mining' },
  },
  {
    id: 'qiangsheng-judicial-2000',
    year: '2000至2010',
    title: '强生集团改制及重大公共事件财产损失司法鉴证',
    metricValue: '行业标杆',
    metricLabel: '上海3700余户与江苏13地市合同信用评价',
    description:
      '2000年强生集团改制拉开国企改制序幕；核心合伙人承担重大涉案资产处置与公共事件财产损失司法鉴定项目；立信天友推广合同信用评价体系。',
    industries: ['public'],
    behaviors: ['soe-ipo', 'judicial', 'fiscal-credit'],
    sourceTag: '国改与司法鉴定',
    actionLabel: '咨询司法鉴证委托',
    targetPage: 'contact',
    query: { topic: '国资改革与司法鉴证评估' },
  },
  {
    id: 'financial-instruments-soe',
    year: '国企财报',
    title: '上海某国有集团 10 项医药与集成电路股权投资',
    metricValue: '估价 9.4 亿元',
    metricLabel: '金融工具公允价值计量 · 含衍生工具',
    description:
      '涵盖可转债、优先股、受限制股份及嵌入式衍生工具，为大型国企财报编制提供严谨公允价值参考。',
    industries: ['semiconductor', 'healthcare'],
    behaviors: ['financial-reporting', 'soe-ipo'],
    sourceTag: '金融工具计量',
    actionLabel: '了解财报评估服务',
    targetPage: 'practices',
    query: { id: 'enterprise-valuation' },
  },
  {
    id: 'chip-share-payment',
    year: 'IPO期',
    title: '某车规级芯片设计独角兽企业限制性股权激励公允价值',
    metricValue: 'OPM 分配模型',
    metricLabel: '股份支付评估（CAS 11）',
    description:
      '先测算股东全部权益价值，再据融资条款构建股权价值分摊模型并作流动性折扣调整，核定授予日公允价值。',
    industries: ['semiconductor'],
    behaviors: ['financial-reporting', 'soe-ipo'],
    sourceTag: '股份支付评估',
    actionLabel: '了解财报评估服务',
    targetPage: 'practices',
    query: { id: 'enterprise-valuation' },
  },
  {
    id: 'zeebrugge-port',
    year: '跨境港口',
    title: '上海国际港务集团 · 比利时泽布吕赫港口评估',
    metricValue: '国际认可',
    metricLabel: '获港务局与境外机构一致认可',
    description:
      '受上港集团委托赴比利时开展世界著名港口调研与评估，结果获港务局与境外合作机构一致认可。',
    industries: ['infrastructure'],
    behaviors: ['outbound'],
    sourceTag: '境外基础设施',
    actionLabel: '查看跨境估值能力',
    targetPage: 'practices',
    query: { id: 'outbound-valuation' },
  },
  {
    id: 'ningbo-port-ppa',
    year: '长三角国资',
    title: '宁波港吉码头 PPA 与浙江省海港投资运营集团增资扩股',
    metricValue: '港口标杆',
    metricLabel: '宁波航运交易所、宁波商业银行与宁波港集团项目',
    description:
      '由宁波立信承接完成宁波港吉码头合并对价分摊（PPA）及浙江省海港投资运营集团增资扩股等区域重大国资与金融项目。',
    industries: ['infrastructure'],
    behaviors: ['financial-reporting', 'soe-ipo'],
    sourceTag: '港口国资与PPA',
    actionLabel: '查看宁波立信团队',
    targetPage: 'members',
    query: {},
  },
];

export type ResearchTopicId =
  | 'all'
  | 'standards'
  | 'soe-compliance'
  | 'data-ip'
  | 'mining'
  | 'performance';

export interface ResearchTopicOption {
  id: ResearchTopicId;
  label: string;
}

export const RESEARCH_TOPIC_OPTIONS: ResearchTopicOption[] = [
  { id: 'all', label: '全部研究' },
  { id: 'standards', label: '评估准则' },
  { id: 'soe-compliance', label: '国资与合规' },
  { id: 'data-ip', label: '数据与知识产权' },
  { id: 'mining', label: '矿业权' },
  { id: 'performance', label: '绩效评价' },
];

export interface ResearchPublication {
  id: string;
  year: string;
  title: string;
  commissioner: string;
  topics: Exclude<ResearchTopicId, 'all'>[];
  summary: string;
  contactTopic: string;
}

export const RESEARCH_PUBLICATIONS: ResearchPublication[] = [
  {
    id: 'res-2025-compliance',
    year: '2025',
    title: '上海市资产评估执业典型案例解析与机构治理合规课题',
    commissioner: '上海资产评估协会',
    topics: ['soe-compliance'],
    summary:
      '主持参与《上海市资产评估执业典型案例解析与合规性提升路径》《上海市中小型资产评估机构治理与合规（含内控）提升管理》等课题，系统梳理执业风险与内控建设要点。',
    contactTopic: '国资改革与司法鉴证评估',
  },
  {
    id: 'res-2024-data-ivs',
    year: '2024',
    title: '数据资产化若干问题研究、国企价值管理与《国际评估准则》翻译',
    commissioner: '中国资产评估协会 / 课题研究',
    topics: ['data-ip', 'standards'],
    summary:
      '主持《数据资产化的若干问题研究》《上海市国有企业价值管理分析评价研究》等课题，并受中评协委托负责《国际评估准则》（IVS）翻译工作，衔接国际估值框架与国内实务。',
    contactTopic: '数据资产、知识产权与尽职调查',
  },
  {
    id: 'res-2023-fund-budget',
    year: '2023',
    title: '国有企业基金份额数字化估值与资本经营预算绩效指标研究',
    commissioner: '重点课题研究',
    topics: ['soe-compliance', 'performance'],
    summary:
      '主持《国有企业基金份额估值方法体系与数字化估值系统建设》《国有资本经营预算绩效指标体系研究》等课题，推动私募基金份额估值工具化与预算绩效评价标准化。',
    contactTopic: '财政绩效评价与企业资信评估',
  },
  {
    id: 'res-2022-soe-guides',
    year: '2022',
    title: '国有企业非金融不良资产与上海老字号品牌估值指引',
    commissioner: '行业规范性文件',
    topics: ['soe-compliance'],
    summary:
      '负责起草《上海市国有企业非金融不良资产估值指引》《上海国有老字号品牌估值指引（试行）》等规范性文件，为特殊资产处置与品牌价值计量提供操作依据。',
    contactTopic: '国资改革与司法鉴证评估',
  },
  {
    id: 'res-2021-sasac-checklist',
    year: '2021',
    title: '国资评估项目实务问答、审核清单与模拟实验教材',
    commissioner: '上海市国资委 / 高校合作',
    topics: ['soe-compliance'],
    summary:
      '主持上海市国资委委托《国资评估项目实务问答》《国资评估审核清单》编写，并编制高校教材《资产评估模拟实验案例》，助力监管审核口径统一与专业人才培养。',
    contactTopic: '国资改革与司法鉴证评估',
  },
  {
    id: 'res-2020-supervision',
    year: '2020',
    title: '发挥资产评估行业在财会监督管理工作中的作用',
    commissioner: '上海资产评估协会',
    topics: ['soe-compliance'],
    summary:
      '主持上海资产评估协会委托《发挥资产评估行业在财会监督管理工作中的作用》课题，研究资产评估独立鉴证职能与财会监督机制的协同路径。',
    contactTopic: '国资改革与司法鉴证评估',
  },
  {
    id: 'res-2017-ip-archive',
    year: '2017',
    title: '《知识产权资产评估指南讲解》与《资产评估档案准则讲解》',
    commissioner: '中国资产评估协会',
    topics: ['data-ip', 'standards'],
    summary:
      '负责中评协《知识产权资产评估指南讲解》《资产评估档案准则讲解》编写工作，将无形资产估值原理与底稿档案合规标准转化为执业参考指引。',
    contactTopic: '数据资产、知识产权与尽职调查',
  },
  {
    id: 'res-2016-mining-revision',
    year: '2016',
    title: '《中国矿业权评估准则》修订',
    commissioner: '行业准则修订',
    topics: ['mining', 'standards'],
    summary:
      '参与《中国矿业权评估准则》修订工作，结合境内外矿产资源储量核实与折现现金流实务经验完善准则条款。',
    contactTopic: '矿业权与油气自然资源评估',
  },
  {
    id: 'res-2014-ip-perf',
    year: '2014至2015',
    title: '《知识产权资产评估指南》起草与绩效评价共性指标体系课题',
    commissioner: '中评协 / 绩效评价协会',
    topics: ['data-ip', 'performance', 'standards'],
    summary:
      '负责中评协《知识产权资产评估指南》起草及绩效评价协会《绩效评价共性指标体系》课题，奠定知识产权评估与财政绩效评价体系化方法基础。',
    contactTopic: '财政绩效评价与企业资信评估',
  },
  {
    id: 'res-2008-report-workpaper',
    year: '2008至2023',
    title: '全国资产评估报告准则与工作底稿准则持续编写',
    commissioner: '中国资产评估协会',
    topics: ['standards'],
    summary:
      '持续参与全国资产评估报告准则编写，主持全国资产评估工作底稿准则及细化编写工作，长期服务于全国评估报告规范与底稿质量体系建设。',
    contactTopic: '企业价值与各类单项资产评估',
  },
  {
    id: 'res-2004-mining-ip-pledge',
    year: '2004至2012',
    title: '矿业权评估指南、参数指导意见审核与知识产权质押融资研究',
    commissioner: '准则编写组 / 财政部',
    topics: ['mining', 'data-ip', 'standards'],
    summary:
      '参与编写《中国矿业权评估指南》（2004版）、审核《矿业权评估参数确定指导意见》及承担财政部《知识产权质押融资评估案例比较研究》。',
    contactTopic: '矿业权与油气自然资源评估',
  },
];
