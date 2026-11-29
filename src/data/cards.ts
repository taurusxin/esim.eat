import { AFFILIATE_LINKS, SITE } from './site';

export type BrandId = 'estk' | 'nine' | 'xe';

export interface CardModelSpec {
  name: string;
  metric: string;
  isNew?: boolean;
}

export interface PhysicalCard {
  id: BrandId;
  name: string;
  heroModel: string;
  heroLine1: string;
  heroLine2: string;
  heroChipLabel: string;
  subtitle: string;
  badge: string;
  description: string;
  modelRowLabel: string;
  models: CardModelSpec[];
  specs: { label: string; value: string }[];
  priceRange: string;
  couponCode: string;
  couponLabel: string;
  url: string;
  accentHex: string;
  highlights: string[];
}

export const PHYSICAL_CARDS: PhysicalCard[] = [
  {
    id: 'estk',
    name: 'ESTK',
    heroModel: 'ESTK Max+',
    heroLine1: 'Up to 60 eSIMs · 1600 KiB 双 SE',
    heroLine2: '双 EID · Cloud Enhance · 5G SA',
    heroChipLabel: 'DUAL SE · 5G',
    subtitle: 'C / Plus+ / Max / Max+ · 旗舰生态',
    badge: 'iPhone 开箱即用',
    description:
      '老牌 eSIM 实体卡，生态最完整：STK 菜单直切并兼容 lpac、OpenEUICC 等开源工具与电脑读卡器，iOS 可配合 Cloud Enhance 直接下载。新旗舰 Max+ 采用 1600KiB 双 SE / 双 EID 架构与新一代 COS，兼顾大容量囤卡与高兼容性，支持 5G SA。',
    modelRowLabel: '容量 / 架构',
    models: [
      { name: 'C', metric: '512KiB' },
      { name: 'Plus+', metric: '1024KiB' },
      { name: 'Max', metric: '1600KiB' },
      { name: 'Max+', metric: '1600KiB·双SE', isNew: true },
    ],
    specs: [
      { label: '可存 Profile', value: '约 13 – 60 个 · 不限写入' },
      { label: '管理方式', value: 'STK / 云增强 / 开源 LPA / 读卡器' },
      { label: '参考价', value: '约 ¥61–210' },
    ],
    priceRange: '约 ¥61–210',
    couponCode: SITE.couponCode,
    couponLabel: '9 折优惠码',
    url: AFFILIATE_LINKS.estk,
    accentHex: '#27272A',
    highlights: ['双 SE / 双 EID', '开源 LPA', '5G SA'],
  },
  {
    id: 'nine',
    name: '9eSIM',
    heroModel: '9eSIM B1 / V3',
    heroLine1: 'B1 内置蓝牙免读卡器 · 1.1 MB',
    heroLine2: 'V3 1.5 MB · Kigen OS · 50 profiles',
    heroChipLabel: 'BLE · KIGEN',
    subtitle: 'V0 / V0 Max / V3 / B1 · 蓝牙与开源',
    badge: '新款 B1 内置蓝牙',
    description:
      '主打开放 eUICC 标准、无账号绑定，LPA 栈开源并兼容 NekokoLPA、OpenEUICC 等社区工具。新款 B1 在 SIM 卡内集成低功耗蓝牙（由卡槽取电），iPhone / 鸿蒙无需外置读卡器即可直连 App 写卡；旗舰 V3 采用英国 Kigen OS（1.5MB），V0 Max / V3 附赠 1GB 全球流量。',
    modelRowLabel: '容量 / 亮点',
    models: [
      { name: 'V0', metric: '480KB' },
      { name: 'V0 Max', metric: '1.1MB' },
      { name: 'V3', metric: '1.5MB·Kigen' },
      { name: 'B1', metric: '1.1MB·蓝牙', isNew: true },
    ],
    specs: [
      { label: '可存 Profile', value: '15 / 30 / 50 个 · 不限写入' },
      { label: '管理方式', value: 'B1 蓝牙直连 / STK / Android / 开源 LPA' },
      { label: '参考价', value: '约 ¥102–197（B1 约 ¥197）' },
    ],
    priceRange: '约 ¥102–197',
    couponCode: SITE.couponCode,
    couponLabel: '9 折优惠码',
    url: AFFILIATE_LINKS.nine,
    accentHex: '#2563EB',
    highlights: ['B1 蓝牙直连', '无账号绑定', 'Kigen OS'],
  },
  {
    id: 'xe',
    name: 'XeSIM',
    heroModel: 'XeSIM X2 Pro',
    heroLine1: 'iOS · Android · HarmonyOS',
    heroLine2: '30 profiles · iPhone 免安卓',
    heroChipLabel: 'GSMA CERT',
    subtitle: 'X1 / X2 / X2 Pro · 三系统 App',
    badge: '三系统 App',
    description:
      '内置 GSMA 认证证书，官方 App 覆盖 Android、iOS、HarmonyOS NEXT 三大系统。X2 Pro 纯 iPhone 也能独立完成写卡（免借安卓机），并附带 SeedLink。X1 为入门款（限 5 次下载），X2 起不限次写入。',
    modelRowLabel: '写入次数',
    models: [
      { name: 'X1', metric: '限 5 次' },
      { name: 'X2', metric: '不限写入' },
      { name: 'X2 Pro', metric: '不限·免安卓' },
    ],
    specs: [
      { label: '可存 Profile', value: '15 / 30 个' },
      { label: '管理方式', value: '三系统官方 App / STK 菜单' },
      { label: '参考价', value: '约 ¥102–245' },
    ],
    priceRange: '约 ¥102–245',
    couponCode: SITE.couponCode,
    couponLabel: '9 折优惠码',
    url: AFFILIATE_LINKS.xe,
    accentHex: '#EA580C',
    highlights: ['三系统覆盖', '纯 iPhone 写卡', 'SeedLink'],
  },
];

export interface FinderScenario {
  id: string;
  icon: 'smartphone' | 'terminal' | 'layers' | 'wallet';
  title: string;
  tag: string;
  summary: string;
  recommendedIds: BrandId[];
  recommendedModel: string;
  reason: string;
}

export const FINDER_SCENARIOS: FinderScenario[] = [
  {
    id: 'iphone',
    icon: 'smartphone',
    title: '国行 iPhone 免读卡器',
    tag: '纯 iOS 写卡',
    summary: '9eSIM B1（内置蓝牙直连）、ESTK（云增强直下）或 XeSIM X2 Pro（免安卓）。',
    recommendedIds: ['nine', 'estk', 'xe'],
    recommendedModel: '9eSIM B1 / ESTK Plus+·Max+ / XeSIM X2 Pro',
    reason:
      '三家现均支持纯 iPhone 独立写卡：追求无线直连选 9eSIM B1（卡内蓝牙绕过 iOS 限制），看重全工具链选 ESTK，偏好三端官方 App 选 XeSIM X2 Pro。',
  },
  {
    id: 'android',
    icon: 'terminal',
    title: '安卓玩家 / 折腾党',
    tag: '开源自由',
    summary: '9eSIM V3（Kigen OS 开源自由）或 ESTK Max+（双 SE / 双 EID 玩法最全）。',
    recommendedIds: ['nine', 'estk'],
    recommendedModel: '9eSIM V3 或 ESTK Max+',
    reason:
      '9eSIM 无账号绑定且兼容 NekokoLPA / OpenEUICC 等社区工具；ESTK Max+ 提供双 SE / 双 EID 隔离与 SoftSIM / 读卡器生态，进阶折腾空间最大。',
  },
  {
    id: 'multi',
    icon: 'layers',
    title: '要大容量囤多号',
    tag: '50–60 Profile',
    summary: 'ESTK Max / Max+（1600KiB · 双 SE）或 9eSIM V3（1.5MB · 50 个）。',
    recommendedIds: ['estk', 'nine'],
    recommendedModel: 'ESTK Max+ (1600KiB 双 SE) 或 9eSIM V3 (1.5MB)',
    reason:
      'ESTK Max+ 双独立安全空间可囤高达 60 个 Profile 且支持双 EID 隔离；9eSIM V3 拥有 1.5MB Kigen OS 空间，性价比极高。',
  },
  {
    id: 'budget',
    icon: 'wallet',
    title: '预算有限先试水',
    tag: '百元内起',
    summary: 'ESTK C（约 ¥61）、9eSIM V0（约 ¥102）或 XeSIM X1（约 ¥102）。',
    recommendedIds: ['estk', 'nine', 'xe'],
    recommendedModel: 'ESTK C / 9eSIM V0 / XeSIM X1',
    reason:
      '低门槛体验实体 eSIM；注意 XeSIM X1 限 5 次下载，若计划高频换号建议选 ESTK C 或 9eSIM V0 起步。',
  },
];

export interface ComparisonRow {
  param: string;
  estk: string;
  nine: string;
  xe: string;
  best?: BrandId[];
}

export const COMPARISON_ROWS: ComparisonRow[] = [
  { param: '型号阵容', estk: 'C / Plus+ / Max / Max+', nine: 'V0 / V0 Max / V3 / B1', xe: 'X1 / X2 / X2 Pro' },
  { param: '参考价', estk: '约 ¥61–210', nine: '约 ¥102–197', xe: '约 ¥102–245', best: ['estk'] },
  { param: '存储容量', estk: '512KiB–1600KiB（Max+ 双 SE）', nine: '480KB–1.5MB（B1 为 1.1MB）', xe: '—', best: ['estk', 'nine'] },
  { param: 'Profile 上限', estk: '最高 60（Max / Max+）', nine: '15 / 30（B1）/ 50（V3）', xe: '15 / 30', best: ['estk'] },
  { param: '下载次数', estk: '不限', nine: '不限', xe: 'X1 限 5 次，X2 起不限', best: ['estk', 'nine'] },
  {
    param: '写卡 / 切换',
    estk: 'STK / Cloud Enhance / 开源 LPA / 读卡器',
    nine: 'B1 蓝牙直连 / STK / Android / 开源 LPA',
    xe: 'STK / 三系统官方 App',
    best: ['estk', 'nine'],
  },
  {
    param: 'iPhone 友好度',
    estk: '高（STK 直切 + Cloud Enhance）',
    nine: 'B1 高（内置蓝牙免读卡器）/ 其余中',
    xe: 'X2 Pro 高（免安卓）',
    best: ['estk', 'nine', 'xe'],
  },
  {
    param: 'App / 生态',
    estk: '官方 App + 开源（lpac / OpenEUICC）',
    nine: '开源 LPA（NekokoLPA / MiniLPA 等）',
    xe: 'Android / iOS / 鸿蒙',
  },
  {
    param: '核心特色',
    estk: 'Max+ 双 SE / 双 EID · 5G SA · SoftSIM',
    nine: 'B1 卡内蓝牙无电池 · V0 Max/V3 送 1GB',
    xe: 'X2 Pro 含 SeedLink',
  },
];
