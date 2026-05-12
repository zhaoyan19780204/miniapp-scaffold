import { useEffect, useState } from 'react';
import { View, Text } from '@tarojs/components';
import { useUserStore } from '@/store/userStore';
import { siteConfig } from '@/config/site';
import NavBar from '@/components/NavBar/index';
import EmptyState from '@/components/EmptyState/index';
import { formatDate } from '@/utils/format';
import './index.scss';

export default function DashboardPage() {
  const { user, subscription } = useUserStore();

  return (
    <View className="dashboard-page">
      <NavBar title={siteConfig.name} />

      <View className="dashboard-content">
        {/* 用户问候 */}
        <View className="welcome-card">
          <Text className="welcome-text">
            你好，{user?.email || user?.phone || '用户'}
          </Text>
          {subscription ? (
            <Text className="sub-badge">
              {subscription.tier === 'paid'
                ? `会员 · ${formatDate(subscription.endDate)} 到期`
                : '免费用户'}
            </Text>
          ) : (
            <Text className="sub-badge">免费用户</Text>
          )}
        </View>

        {/* 内容区域占位 */}
        <View className="content-area">
          <EmptyState text="此处放置你的业务内容" />
        </View>
      </View>
    </View>
  );
}
