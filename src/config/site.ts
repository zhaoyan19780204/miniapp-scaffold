/**
 * 站点配置中心
 *
 * ★ 这是你唯一需要修改的配置文件 ★
 * 新建小程序时只改这里即可。
 *
 * 安全红线：此文件不含任何密钥——所有密钥走后端。
 */
export const siteConfig = {
  name: '我的小程序',
  tagline: '',

  brand: {
    primaryColor: '#3B82F6',
  },

  pages: {
    index: '/pages/index/index',
    login: '/pages/login/index',
    dashboard: '/pages/dashboard/index',
    checkout: '/pages/payment/checkout/index',
    success: '/pages/payment/success/index',
    profile: '/pages/profile/index',
  },

  payment: {
    plans: [
      { id: 'monthly', name: '月度会员', price: 39, days: 30 },
      { id: 'annual', name: '年度会员', price: 199, days: 365 },
    ],
  },
} as const;

export type SiteConfig = typeof siteConfig;
