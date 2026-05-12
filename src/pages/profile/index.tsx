import { View, Text } from '@tarojs/components';
import Taro from '@tarojs/taro';
import { useUserStore } from '@/store/userStore';
import { logout } from '@/utils/auth';
import { formatDate } from '@/utils/format';
import { siteConfig } from '@/config/site';
import NavBar from '@/components/NavBar/index';
import './index.scss';

export default function ProfilePage() {
  const { user, subscription } = useUserStore();

  function handleLogout() {
    Taro.showModal({
      title: '退出登录',
      content: '确定要退出吗？',
      success: res => {
        if (res.confirm) logout();
      },
    });
  }

  return (
    <View className="profile-page">
      <NavBar title="个人中心" />

      <View className="profile-content">
        {/* 用户信息 */}
        <View className="profile-section">
          <View className="section-title">账号信息</View>
          <View className="info-row">
            <Text className="info-label">邮箱</Text>
            <Text className="info-value">{user?.email || '未设置'}</Text>
          </View>
          <View className="info-row">
            <Text className="info-label">手机</Text>
            <Text className="info-value">{user?.phone || '未绑定'}</Text>
          </View>
          <View className="info-row">
            <Text className="info-label">注册时间</Text>
            <Text className="info-value">{user?.createdAt ? formatDate(user.createdAt) : '-'}</Text>
          </View>
        </View>

        {/* 订阅 */}
        <View className="profile-section">
          <View className="section-title">订阅状态</View>
          {subscription ? (
            <View>
              <View className="info-row">
                <Text className="info-label">等级</Text>
                <Text className={`info-value ${subscription.tier === 'paid' ? 'highlight' : ''}`}>
                  {subscription.tier === 'paid' ? '付费会员' : '免费用户'}
                </Text>
              </View>
              <View className="info-row">
                <Text className="info-label">到期</Text>
                <Text className="info-value">{formatDate(subscription.endDate)}</Text>
              </View>
            </View>
          ) : (
            <View className="info-row">
              <Text className="info-value secondary">免费用户</Text>
            </View>
          )}
        </View>

        {/* 升级 */}
        <View
          className="upgrade-btn"
          onClick={() => Taro.navigateTo({ url: siteConfig.pages.checkout })}
        >
          升级会员
        </View>

        {/* 退出 */}
        <View className="logout-btn" onClick={handleLogout}>
          退出登录
        </View>
      </View>
    </View>
  );
}
