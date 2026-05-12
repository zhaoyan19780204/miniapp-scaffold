import Taro from '@tarojs/taro';
import { request } from './request';
import type { ApiResponse } from '@/types';

interface PaySignParams {
  appId: string;
  timeStamp: string;
  nonceStr: string;
  package: string;
  signType: string;
  paySign: string;
}

/**
 * 发起微信 JSAPI 支付（小程序内）
 *
 * 流程：
 * 1. POST /api/payment/create-order → orderId
 * 2. POST /api/payment/wechat/jsapi-order → 支付签名参数
 * 3. Taro.requestPayment → 弹出支付
 * 4. 轮询 GET /api/payment/verify → 确认支付状态
 */
export async function startPayment(
  planId: string,
): Promise<{ success: boolean; orderId?: string }> {
  // 1. 创建订单
  const orderRes = await request<{ orderId: string }>(
    '/api/payment/create-order',
    { method: 'POST', data: { planId, provider: 'wechat' } },
  );

  if (!orderRes.success || !orderRes.data) {
    Taro.showToast({ title: orderRes.error || '创建订单失败', icon: 'none' });
    return { success: false };
  }

  const { orderId } = orderRes.data;

  // 2. 获取 JSAPI 支付参数
  const payRes = await request<PaySignParams>(
    '/api/payment/wechat/jsapi-order',
    { method: 'POST', data: { orderId } },
  );

  if (!payRes.success || !payRes.data) {
    Taro.showToast({ title: payRes.error || '下单失败', icon: 'none' });
    return { success: false };
  }

  // 3. 调起支付
  try {
    const payResult = await Taro.requestPayment({
      nonceStr: payRes.data.nonceStr,
      package: payRes.data.package,
      paySign: payRes.data.paySign,
      timeStamp: payRes.data.timeStamp,
      signType: payRes.data.signType,
    });

    if (payResult.errMsg === 'requestPayment:ok') {
      // 4. 轮询确认支付
      await pollPaymentStatus(orderId);
      return { success: true, orderId };
    }

    Taro.showToast({ title: '支付取消', icon: 'none' });
    return { success: false };
  } catch (err) {
    const msg = (err as { errMsg?: string })?.errMsg || '支付失败';
    if (msg.includes('cancel')) {
      Taro.showToast({ title: '支付取消', icon: 'none' });
    } else {
      Taro.showToast({ title: msg, icon: 'none' });
    }
    return { success: false };
  }
}

/**
 * 轮询确认支付状态（最多 10 次，每次间隔 2s）
 */
async function pollPaymentStatus(orderId: string): Promise<boolean> {
  for (let i = 0; i < 10; i++) {
    await delay(2000);
    const res = await request<{ status: string }>(
      '/api/payment/verify',
      { method: 'POST', data: { orderId } },
    );

    if (res.success && res.data?.status === 'completed') {
      return true;
    }
  }
  return false;
}

function delay(ms: number): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms));
}
