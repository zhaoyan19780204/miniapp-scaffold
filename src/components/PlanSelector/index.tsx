import { View, ScrollView } from '@tarojs/components';
import { siteConfig } from '@/config/site';
import './index.scss';

const plans = siteConfig.payment.plans;

interface Props {
  selectedId: string;
  onSelect: (planId: string) => void;
}

export default function PlanSelector({ selectedId, onSelect }: Props) {
  return (
    <ScrollView scrollX className="plan-selector">
      <View className="plan-list">
        {plans.map(plan => (
          <View
            key={plan.id}
            className={`plan-card ${selectedId === plan.id ? 'active' : ''}`}
            onClick={() => onSelect(plan.id)}
          >
            <View className="plan-name">{plan.name}</View>
            <View className="plan-price">¥{plan.price}</View>
            <View className="plan-days">{plan.days}天</View>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}
