import { defineConfig } from '@tarojs/cli';
import path from 'path';

const config = defineConfig({
  projectName: 'miniapp-scaffold',
  alias: {
    '@': path.resolve(__dirname, '../src'),
  },
  date: '2025-1-1',
  designWidth: 375,
  deviceRatio: {
    375: 2,
    640: 2.34 / 2,
    750: 1,
    828: 1.81 / 2,
  },
  sourceRoot: 'src',
  outputRoot: 'dist',
  plugins: ['@tarojs/plugin-framework-react'],
  defineConstants: {},
  copy: {
    patterns: [],
    options: {},
  },
  framework: 'react',
  compiler: 'webpack5',
  sass: {
    resource: [
      path.resolve(__dirname, '..', 'src/styles/variables.scss'),
      path.resolve(__dirname, '..', 'src/styles/mixins.scss'),
    ],
  },
  mini: {
    postcss: {
      pxtransform: {
        enable: true,
        config: {},
      },
      url: {
        enable: true,
        config: { limit: 1024 },
      },
      cssModules: {
        enable: true,
        config: {
          namingPattern: 'module',
          generateScopedName: '[name]__[local]___[hash:base64:5]',
        },
      },
    },
  },
  h5: {
    publicPath: '/',
    staticDirectory: 'static',
    postcss: {
      autoprefixer: { enable: true, config: {} },
      cssModules: {
        enable: true,
        config: {
          namingPattern: 'module',
          generateScopedName: '[name]__[local]___[hash:base64:5]',
        },
      },
    },
  },
});

export default (merge: any) => {
  if (process.env.NODE_ENV === 'development') {
    // eslint-disable-next-line @typescript-eslint/no-var-requires
    return merge({}, config, require('./dev').default);
  }
  // eslint-disable-next-line @typescript-eslint/no-var-requires
  return merge({}, config, require('./prod').default);
};
