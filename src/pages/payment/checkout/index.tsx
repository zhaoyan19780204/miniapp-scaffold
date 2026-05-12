import { useState } from 'react';
import { View, Text } from '@tarojs/components';
import { siteConfig } from '@/config/site';
import NavBar from '@/components/NavBar/index';
import PlanSelector from '@/components/PlanSelector/index';
import PayButton from '@/components/PayButton/index';
import './index.scss';

const plans = siteConfig.payment.plans;

export default function CheckoutPage() {
  const [selectedPlan, setSelectedPlan] = useState<string>(plans[0]?.id || '');

  const selected = plans.find(p => p.id === selectedPlan);

  return (
    <View className="checkout-page">
      <NavBar title="选择套餐" showBack />

      <View className="checkout-content">
        <PlanSelector selectedId={selectedPlan} onSelect={setSelectedPlan} />

        {selected && (
          <View className="checkout-summary">
            <View className="summary-row">
              <Text className="summary-label">套餐</Text>
              <Text className="summary-value">{selected.name}</Text>
            </View>
            <View className="summary-row">
              <Text className="summary-label">价格</Text>
              <Text className="summary-price">¥{selected.price}</Text>
            </View>
          </View>
        )}

        <View className="checkout-action">
          <PayButton planId={selectedPlan} label={`支付 ¥${selected?.price || 0}`} />
        </View>
      </View>
    </View>
  );
}
