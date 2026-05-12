import Taro from '@tarojs/taro';
import { STORAGE_KEYS } from '@/constants/constants';
import { request } from './request';
import type { UserProfile } from '@/types';

/**
 * 微信登录：
 * 1. 调用 wx.login() 获取 code
 * 2. 将 code 发送到后端，换取 JWT token
 * 3. 获取用户资料
 */
export async function wxLogin(): Promise<{ token: string; user: UserProfile } | null> {
  try {
    const loginRes = await Taro.login();
    if (!loginRes.code) throw new Error('wx.login 失败');

    // 发送 code 到后端
    const res = await request<{ token: string; user: UserProfile }>(
      '/api/auth/wechat-login',
      { method: 'POST', data: { code: loginRes.code }, skipAuth: true },
    );

    if (!res.success || !res.data) {
      Taro.showToast({ title: res.error || '登录失败', icon: 'none' });
      return null;
    }

    // 存储 token
    Taro.setStorageSync(STORAGE_KEYS.TOKEN, res.data.token);
    Taro.setStorageSync(STORAGE_KEYS.USER, res.data.user);

    return res.data;
  } catch {
    Taro.showToast({ title: '登录失败', icon: 'none' });
    return null;
  }
}

/**
 * 获取本地存储的用户信息
 */
export function getLocalUser(): UserProfile | null {
  try {
    const user = Taro.getStorageSync(STORAGE_KEYS.USER);
    return user || null;
  } catch {
    return null;
  }
}

/**
 * 获取本地 token
 */
export function getLocalToken(): string | null {
  try {
    const token = Taro.getStorageSync(STORAGE_KEYS.TOKEN);
    return token || null;
  } catch {
    return null;
  }
}

/**
 * 退出登录
 */
export function logout(): void {
  Taro.removeStorageSync(STORAGE_KEYS.TOKEN);
  Taro.removeStorageSync(STORAGE_KEYS.USER);
  Taro.removeStorageSync(STORAGE_KEYS.SUBSCRIPTION);
  Taro.reLaunch({ url: '/pages/login/index' });
}
