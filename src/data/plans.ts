import { AFFILIATE_LINKS, SITE } from './site';

export type PlanCategory = 'fixed' | 'daily';

export interface DataPlan {
  id: string;
  category: PlanCategory;
  name: string;
  quotaLabel: string;
  /** 用于单价计算：定额套餐表示总 GB，日票表示天数 */
  quotaGb?: number;
  days: number;
  validityLabel: string;
  usdPrice: number;
  tag?: string;
  featured?: boolean;
}

export const ESIMCC_META = {
  brand: 'esim.cc',
  url: AFFILIATE_LINKS.esimcc,
  couponCode: SITE.couponCode,
  featuredTitle: 'esim.cc 年卡',
  featuredSubtitle: '长期主力 · 国内支付友好',
  featuredVolume: '100GB',
  featuredPeriod: '365 天',
  featuredUsd: 49.9,
  featuredHighlights: [
    '官网约 ¥339，使用 9 折码后约 ¥305（折合 ¥3.05/GB）',
    '支持支付宝、银联及常见银行卡',
    '中国移动 4/5G，ChatGPT / Claude 可用',
    '用户实测 NSA 5G 可达 100Mbps+；部分线路国内应用经香港、国际服务经新加坡',
    '支持热点共享',
  ],
  structureSpecs: [
    { label: '日票高速', value: '每天 2GB 高速' },
    { label: '日票时长', value: '1 – 30 天可选' },
    { label: '定额套餐', value: '1GB – 100GB' },
    { label: '定额有效期', value: '30 – 365 天' },
    { label: '激活时限', value: '购买后 90 天内' },
    { label: '超量规则', value: '日票降至 128kbps 不限量' },
  ],
  footnote:
    '中国移动 4/5G · 日票每天 2GB 高速后降至 128kbps · 定额套餐覆盖 30–365 天 · 支持热点 · 购买后 90 天内激活。优惠码、活动价、网络出口与 AI 服务可用性可能调整，请以下单页和实际分配线路为准。',
};

export const DATA_PLANS: DataPlan[] = [
  // 定额套餐 (30 - 365天)
  {
    id: 'fixed-1g',
    category: 'fixed',
    name: '定额 · 1GB',
    quotaLabel: '1GB',
    quotaGb: 1,
    days: 30,
    validityLabel: '30 天',
    usdPrice: 1.6,
    tag: '入门试水',
  },
  {
    id: 'fixed-3g',
    category: 'fixed',
    name: '定额 · 3GB',
    quotaLabel: '3GB',
    quotaGb: 3,
    days: 30,
    validityLabel: '30 天',
    usdPrice: 3.9,
  },
  {
    id: 'fixed-5g',
    category: 'fixed',
    name: '定额 · 5GB',
    quotaLabel: '5GB',
    quotaGb: 5,
    days: 30,
    validityLabel: '30 天',
    usdPrice: 4.9,
  },
  {
    id: 'fixed-10g',
    category: 'fixed',
    name: '定额 · 10GB',
    quotaLabel: '10GB',
    quotaGb: 10,
    days: 30,
    validityLabel: '30 天',
    usdPrice: 5.8,
    tag: '月度划算',
  },
  {
    id: 'fixed-30g',
    category: 'fixed',
    name: '定额 · 30GB',
    quotaLabel: '30GB',
    quotaGb: 30,
    days: 90,
    validityLabel: '90 天',
    usdPrice: 17.5,
  },
  {
    id: 'fixed-50g',
    category: 'fixed',
    name: '定额 · 50GB',
    quotaLabel: '50GB',
    quotaGb: 50,
    days: 180,
    validityLabel: '180 天',
    usdPrice: 25.9,
  },
  {
    id: 'fixed-100g',
    category: 'fixed',
    name: '定额 · 100GB',
    quotaLabel: '100GB',
    quotaGb: 100,
    days: 365,
    validityLabel: '365 天',
    usdPrice: 49.9,
    tag: '长期首选',
    featured: true,
  },
  // 日票 (每天 2GB 高速 + 128kbps 不限量)
  {
    id: 'daily-1d',
    category: 'daily',
    name: '日票 · 1 天',
    quotaLabel: '每天 2GB 高速',
    days: 1,
    validityLabel: '1 天',
    usdPrice: 2.99,
  },
  {
    id: 'daily-3d',
    category: 'daily',
    name: '日票 · 3 天',
    quotaLabel: '每天 2GB 高速',
    days: 3,
    validityLabel: '3 天',
    usdPrice: 6.0,
  },
  {
    id: 'daily-5d',
    category: 'daily',
    name: '日票 · 5 天',
    quotaLabel: '每天 2GB 高速',
    days: 5,
    validityLabel: '5 天',
    usdPrice: 10.0,
  },
  {
    id: 'daily-7d',
    category: 'daily',
    name: '日票 · 7 天',
    quotaLabel: '每天 2GB 高速',
    days: 7,
    validityLabel: '7 天',
    usdPrice: 14.0,
    tag: '短期旅行',
  },
  {
    id: 'daily-10d',
    category: 'daily',
    name: '日票 · 10 天',
    quotaLabel: '每天 2GB 高速',
    days: 10,
    validityLabel: '10 天',
    usdPrice: 20.0,
  },
  {
    id: 'daily-15d',
    category: 'daily',
    name: '日票 · 15 天',
    quotaLabel: '每天 2GB 高速',
    days: 15,
    validityLabel: '15 天',
    usdPrice: 28.0,
  },
  {
    id: 'daily-22d',
    category: 'daily',
    name: '日票 · 22 天',
    quotaLabel: '每天 2GB 高速',
    days: 22,
    validityLabel: '22 天',
    usdPrice: 40.0,
  },
  {
    id: 'daily-30d',
    category: 'daily',
    name: '日票 · 30 天',
    quotaLabel: '每天 2GB 高速',
    days: 30,
    validityLabel: '30 天',
    usdPrice: 50.0,
  },
];

export function calcPlanPrices(plan: DataPlan) {
  const cny = Math.round(plan.usdPrice * SITE.exchangeRate);
  const cnyDiscount = Math.round(plan.usdPrice * SITE.exchangeRate * SITE.discountRate);
  const usdDiscount = +(plan.usdPrice * SITE.discountRate).toFixed(2);

  const unitCny =
    plan.category === 'fixed' && plan.quotaGb
      ? `¥${(cny / plan.quotaGb).toFixed(2)}/GB`
      : `¥${(cny / plan.days).toFixed(1)}/天`;

  const unitCnyDiscount =
    plan.category === 'fixed' && plan.quotaGb
      ? `¥${(cnyDiscount / plan.quotaGb).toFixed(2)}/GB`
      : `¥${(cnyDiscount / plan.days).toFixed(1)}/天`;

  const unitUsd =
    plan.category === 'fixed' && plan.quotaGb
      ? `$${(plan.usdPrice / plan.quotaGb).toFixed(2)}/GB`
      : `$${(plan.usdPrice / plan.days).toFixed(2)}/天`;

  const unitUsdDiscount =
    plan.category === 'fixed' && plan.quotaGb
      ? `$${(usdDiscount / plan.quotaGb).toFixed(2)}/GB`
      : `$${(usdDiscount / plan.days).toFixed(2)}/天`;

  return {
    cny,
    cnyDiscount,
    usd: plan.usdPrice.toFixed(2),
    usdDiscount: usdDiscount.toFixed(2),
    unitCny,
    unitCnyDiscount,
    unitUsd,
    unitUsdDiscount,
  };
}
