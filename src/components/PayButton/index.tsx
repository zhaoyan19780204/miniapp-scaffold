import { useState } from 'react';
import { View } from '@tarojs/components';
import Taro from '@tarojs/taro';
import { startPayment } from '@/utils/payment';
import './index.scss';

interface Props {
  planId: string;
  label: string;
}

export default function PayButton({ planId, label }: Props) {
  const [loading, setLoading] = useState(false);

  async function handlePay() {
    if (loading) return;
    setLoading(true);

    const result = await startPayment(planId);
    setLoading(false);

    if (result.success) {
      Taro.redirectTo({ url: `/pages/payment/success/index?orderId=${result.orderId}` });
    }
  }

  return (
    <View className={`pay-btn ${loading ? 'disabled' : ''}`} onClick={handlePay}>
      {loading ? '处理中...' : label}
    </View>
  );
}
