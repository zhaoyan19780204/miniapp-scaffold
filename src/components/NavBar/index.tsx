import { View } from '@tarojs/components';
import Taro from '@tarojs/taro';
import './index.scss';

interface Props {
  title: string;
  showBack?: boolean;
}

export default function NavBar({ title, showBack = false }: Props) {
  const statusBarHeight = Taro.getWindowInfo?.()?.statusBarHeight || 20;
  const top = statusBarHeight + 44;

  return (
    <View className="navbar" style={{ paddingTop: `${statusBarHeight}px` }}>
      <View className="navbar-inner" style={{ height: '44px' }}>
        {showBack && (
          <View className="navbar-back" onClick={() => Taro.navigateBack()}>
            返回
          </View>
        )}
        <View className="navbar-title">{title}</View>
        <View className="navbar-placeholder" />
      </View>
      {/* 占位 */}
      <View style={{ height: `${top}px` }} />
    </View>
  );
}
