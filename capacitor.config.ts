import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.ziwei.doushu',
  appName: '紫微斗数',
  // Next.js 静态导出的产物目录（output: 'export' 生成）
  webDir: 'out',
  server: {
    // Android WebView 使用 capacitor scheme 加载本地静态文件，支持 file:// 下的 JS 路由
    androidScheme: 'http',
    // 允许应用内导航指向本地静态页
    allowNavigation: ['*'],
  },
  android: {
    // 允许混合内容（本地 http scheme 下加载资源）
    mixedContentMode: 'always_allow',
    // 允许 WebView 调试（发布时可移除）
    webviewPreferences: {
      javaScriptEnabled: true,
      domStorageEnabled: true,
      allowFileAccess: true,
    },
  },
};

export default config;
