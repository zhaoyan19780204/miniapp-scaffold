import Taro from '@tarojs/taro';

export function showToast(title: string, icon: 'success' | 'error' | 'none' = 'none'): void {
  Taro.showToast({ title, icon, duration: 2000 });
}

export function showLoading(title = '加载中...'): void {
  Taro.showLoading({ title, mask: true });
}

export function hideLoading(): void {
  Taro.hideLoading();
}

export function showModal(title: string, content: string): Promise<boolean> {
  return new Promise(resolve => {
    Taro.showModal({
      title,
      content,
      success: res => resolve(res.confirm),
    });
  });
}
