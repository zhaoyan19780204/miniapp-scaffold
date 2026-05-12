import { View, Text } from '@tarojs/components';
import Taro from '@tarojs/taro';
import { siteConfig } from '@/config/site';
import { useUserStore } from '@/store/userStore';
import './index.scss';

export default function IndexPage() {
  const { isLoggedIn } = useUserStore();

  function handleEnter() {
    if (isLoggedIn()) {
      Taro.switchTab({ url: siteConfig.pages.dashboard });
    } else {
      Taro.navigateTo({ url: siteConfig.pages.login });
    }
  }

  return (
    <View className="index-page">
      <View className="hero">
        <Text className="hero-title">{siteConfig.name}</Text>
        {siteConfig.tagline && <Text className="hero-tagline">{siteConfig.tagline}</Text>}
      </View>

      <View className="hero-btn" onClick={handleEnter}>
        {isLoggedIn() ? '进入应用' : '登录/注册'}
      </View>
    </View>
  );
}
