import { View, Image } from '@tarojs/components';
import './index.scss';

interface Props {
  text: string;
  icon?: string;
}

export default function EmptyState({ text, icon }: Props) {
  return (
    <View className="empty-state">
      {icon && <Image className="empty-icon" src={icon} mode="aspectFit" />}
      <View className="empty-text">{text}</View>
    </View>
  );
}
