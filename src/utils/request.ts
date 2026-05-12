import Taro from '@tarojs/taro';
import { STORAGE_KEYS } from '@/constants/constants';
import type { ApiResponse } from '@/types';

const baseUrl = API_BASE;

export async function request<T = unknown>(
  path: string,
  options: {
    method?: 'GET' | 'POST' | 'PUT' | 'DELETE';
    data?: Record<string, unknown>;
    skipAuth?: boolean;
  } = {},
): Promise<ApiResponse<T>> {
  const { method = 'GET', data, skipAuth = false } = options;

  const header: Record<string, string> = {
    'Content-Type': 'application/json',
  };

  if (!skipAuth) {
    const token = Taro.getStorageSync(STORAGE_KEYS.TOKEN);
    if (token) {
      header['Authorization'] = `Bearer ${token}`;
    }
  }

  try {
    const res = await Taro.request({
      url: `${baseUrl}${path}`,
      method,
      header,
      data: data || {},
    });

    if (res.statusCode === 401) {
      Taro.removeStorageSync(STORAGE_KEYS.TOKEN);
      Taro.removeStorageSync(STORAGE_KEYS.USER);
      Taro.reLaunch({ url: '/pages/login/index' });
      return { success: false, error: '登录已过期' };
    }

    return res.data as ApiResponse<T>;
  } catch (err) {
    const msg = err instanceof Error ? err.message : '网络错误';
    return { success: false, error: msg };
  }
}
