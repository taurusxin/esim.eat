export const SITE = {
  brand: 'TaurusXin',
  name: 'eSIM 装机指南',
  title: 'eSIM 装机指南｜eSIM 实体卡横评 + 中国大陆 eSIM 流量套餐 | TaurusXin',
  ogTitle: 'eSIM 装机指南｜eSIM 实体卡横评 + 中国大陆 eSIM 流量套餐',
  description:
    'eSIM 实体卡横评（ESTK / 9eSIM / XeSIM）与 esim.cc 中国大陆 eSIM 流量套餐价格对比，附 TaurusXin 独家 9 折优惠码，国行 iPhone / 安卓 eSIM 装机一站式指南。',
  ogDescription:
    'eSIM 实体卡横评（ESTK / 9eSIM / XeSIM）与 esim.cc 中国大陆 eSIM 流量套餐价格对比，附 TaurusXin 独家 9 折优惠码。',
  url: 'https://esim.taurusxin.com/',
  ogImage: 'https://esim.taurusxin.com/og.png',
  author: 'TaurusXin',
  locale: 'zh_CN',
  lang: 'zh-CN',
  couponCode: 'TAURUSXIN',
  discountRate: 0.9,
  discountLabel: '9 折',
  /** 2026-07 中国银行折算参考汇率（修改此数值全站价格自动重算） */
  exchangeRate: 6.794,
  dataUpdatedAt: '2026 年 7 月',
  dataUpdatedCode: '2026-07',
  copyrightYear: 2026,
  disclaimer:
    '本站为独立对比评测页面，与上述任何品牌无隶属关系；所有商标归各自所有者。购买链接含本站推广 / 优惠标识。数据仅供参考，购买前请核实官网信息。',
} as const;

export const NAV_LINKS = [
  { id: 'cards', label: '实体卡', href: '#cards' },
  { id: 'comparison', label: '参数对比', href: '#comparison' },
  { id: 'data', label: '流量套餐', href: '#data' },
  { id: 'faq', label: 'FAQ', href: '#faq' },
] as const;

export const AFFILIATE_LINKS = {
  estk: 'https://store.estk.me/?code=TAURUSXIN',
  nine: 'https://www.9esim.com/?coupon=TAURUSXIN',
  xe: 'https://xesim.cc/?DIST=RERPHlU%3D',
  esimcc: 'https://www.esim.cc/?affiliate=TAURUSXIN',
} as const;
