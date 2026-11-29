export interface FaqItem {
  question: string;
  answer: string;
  schemaAnswer?: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'eSIM 实体卡是什么？国行手机能用吗？',
    answer:
      '它是一张可插拔的 eUICC 芯片卡：外形是普通 SIM 卡，内部是 eSIM 芯片。插入不支持 eSIM 的手机（或国行等 eSIM 被禁用的机型）后，就能像 eSIM 手机一样下载和切换多个运营商 Profile，换号不用换卡。国行手机硬件 eSIM 被禁用但卡槽正常，正是这类卡的主场景（手机需无锁）。',
    schemaAnswer:
      '它是一张可插拔的 eUICC 芯片卡：外形是普通 SIM 卡，内部是 eSIM 芯片。插入不支持 eSIM 的手机（或国行等 eSIM 被禁用的机型）后，就能像 eSIM 手机一样下载和切换多个运营商 Profile，换号不用换卡。',
  },
  {
    question: '一张卡能同时激活几个 eSIM？',
    answer:
      '存储上可放几个到几十个 Profile，但同一时刻只能启用一个。双卡手机可以「实体 eSIM 卡 + 手机原生 eSIM」组合双待。',
  },
  {
    question: '去中国旅行，实体卡 + 流量套餐怎么搭配？',
    answer:
      '手机本身支持 eSIM 就直接扫码；不支持就先买一张实体卡，再把套餐 Profile 下载到卡里。本页的 esim.cc 漫游套餐经国际出口回传，无需 VPN 即可访问 Google、ChatGPT，也无需中国实名。',
  },
  {
    question: '价格数据的时效性？',
    answer:
      '本页数据采集于 2026 年 7 月各官网。促销、汇率会导致变化，下单前请以官网实时价格为准。',
  },
];
