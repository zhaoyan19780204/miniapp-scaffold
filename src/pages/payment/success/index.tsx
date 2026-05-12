import { View, Text } from '@tarojs/components';
import Taro, { useRouter } from '@tarojs/taro';
import { siteConfig } from '@/config/site';
import NavBar from '@/components/NavBar/index';
import './index.scss';

export default function SuccessPage() {
  const router = useRouter();
  const orderId = router.params?.orderId || '';

  return (
    <View className="success-page">
      <NavBar title="支付结果" />

      <View className="success-content">
        <View className="success-icon">✓</View>
        <Text className="success-title">支付成功</Text>
        <Text className="success-desc">感谢你的订阅！</Text>

        {orderId && (
          <Text className="success-order">订单号：{orderId}</Text>
        )}

        <View
          className="success-btn"
          onClick={() => Taro.switchTab({ url: siteConfig.pages.dashboard })}
        >
          进入应用
        </View>
      </View>
    </View>
  );
}
