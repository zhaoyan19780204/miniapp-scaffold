import { useState } from 'react';
import { View, Button } from '@tarojs/components';
import Taro from '@tarojs/taro';
import { siteConfig } from '@/config/site';
import { wxLogin } from '@/utils/auth';
import './index.scss';

export default function LoginPage() {
  const [loading, setLoading] = useState(false);

  async function handleLogin() {
    if (loading) return;
    setLoading(true);

    const result = await wxLogin();
    setLoading(false);

    if (result) {
      Taro.showToast({ title: '登录成功', icon: 'success' });
      setTimeout(() => {
        Taro.switchTab({ url: siteConfig.pages.dashboard });
      }, 1000);
    }
  }

  return (
    <View className="login-page">
      <View className="login-card">
        <View className="login-title">{siteConfig.name}</View>
        <View className="login-desc">微信一键登录</View>

        <Button
          className="login-btn"
          openType="getPhoneNumber"
          onGetPhoneNumber={() => {}}
          loading={loading}
          disabled={loading}
        >
          <View onClick={handleLogin}>微信授权登录</View>
        </Button>

        <View className="login-tip">
          登录即表示同意服务条款和隐私政策
        </View>
      </View>
    </View>
  );
}
