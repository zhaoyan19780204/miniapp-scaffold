# 小程序脚手架

基于 Taro 4 + React 18 + TypeScript 的微信小程序万能起手框架。

## 快速开始

```bash
# 1. 克隆仓库
git clone <your-repo-url> my-miniapp
cd my-miniapp

# 2. 安装依赖
npm install

# 3. 配置小程序
# 编辑 project.config.json → 填入你的 appid
# 编辑 src/config/site.ts → 改名称、颜色、套餐
# 编辑 config/prod.ts → 改 API_BASE 为你的后端地址

# 4. 启动开发
npm run dev:weapp

# 5. 在微信开发者工具中打开 dist/ 目录
```

## 技术栈

- **框架**: Taro 4.1 (React 18 + TypeScript)
- **状态管理**: Zustand
- **样式**: SCSS Modules (rpx)
- **支付**: 微信 JSAPI 支付（通过后端 API）

## 配置文件

**唯一需要修改的文件：`src/config/site.ts`**

```ts
export const siteConfig = {
  name: '我的小程序',          // 改这里
  brand: { primaryColor: '#3B82F6' },
  payment: {
    plans: [/* 改套餐 */],
  },
};
```

## 页面结构

```
src/pages/
├── index/         # 首页（落地页）
├── login/         # 微信授权登录
├── dashboard/     # 主面板
├── payment/
│   ├── checkout/  # 收银台/套餐选择
│   └── success/   # 支付成功
└── profile/       # 个人中心
```

## 部署

1. 修改 `config/prod.ts` 中的 `API_BASE` 为生产环境后端地址
2. `npm run build:weapp`
3. 在微信开发者工具中上传代码
