# 紫微斗数 · Android APK 构建指南

本目录已完成 APK 构建所需的全部本地改造,并配置好 GitHub Actions 云端构建工作流。
按下方步骤把代码推送到**你自己的 GitHub 仓库**,即可在云端自动生成可安装的 APK。

---

## 一、已完成的本地改造

为让 Next.js 应用能打包进 Android WebView,做了以下适配:

| 文件 | 改动 |
|---|---|
| `next.config.js` | 增加 `output: 'export'` 静态导出配置 |
| `app/sitemap.ts` / `app/robots.ts` | 增加 `export const dynamic = 'force-static'` |
| `app/knowledge/[star]/[topic]/page.tsx` | 空数据路由提供占位,避免静态导出报错 |
| `app/library/search/page.tsx` | 改为客户端组件,用 `useSearchParams` 读取查询参数 |
| `capacitor.config.ts` | 新建,appId `com.ziwei.doushu`,webDir `out` |
| `android/` | Capacitor 生成的安卓工程(4.4MB) |
| `.github/workflows/build-android.yml` | 云端构建工作流 |
| `package.json` / `package-lock.json` | 增加 Capacitor 7 依赖 |

本地已验证:`npm run build` 成功,38 个页面全部静态导出到 `out/`(4MB),`npx cap add android` 成功。

---

## 二、推送到自己的 GitHub 仓库

当前 `origin` 指向原作者仓库 `Renhuai123/ziwei-doushu`,你没有推送权限。需要先 fork:

### 步骤 1: Fork 原仓库

在浏览器打开 https://github.com/Renhuai123/ziwei-doushu ,点击右上角 **Fork**,fork 到你自己的账号(例如 `yourname/ziwei-doushu`)。

### 步骤 2: 改 remote 并推送本项目

在本目录(`E:/workbuddy/2026-12-10-21-11-02/ziwei-doushu`)执行:

```bash
# 替换为你 fork 后的仓库地址
git remote set-url origin https://github.com/<你的用户名>/ziwei-doushu.git

# 提交所有改造
git add -A
git commit -m "Add Capacitor Android APK build support"

# 推送
git push -u origin main
```

> 如果 fork 后默认分支是 master,把上面最后一条改为 `git push -u origin main:master`,
> 或在 GitHub 仓库设置里把默认分支改成 main。

---

## 三、触发云端构建并下载 APK

1. 推送成功后,打开你 fork 的仓库页面 → **Actions** 标签。
2. 左侧选择 **Build Android APK** 工作流 → 点击右侧 **Run workflow** → **Run workflow**。
3. 等待构建完成(通常 3–6 分钟)。Ubuntu 运行器自带 JDK 17 和 Android SDK,无需你本地安装任何安卓工具链。
4. 构建成功后,进入该次运行详情,页面底部 **Artifacts** 区域找到 `ziwei-doushu-apk`,下载 ZIP。
5. 解压得到 `ziwei-doushu-debug.apk`,传到安卓手机安装即可(需在系统设置中允许"安装未知来源应用")。

---

## 四、APK 的能力与限制

**可用:**

- 排盘(公历出生时间 → 紫微命盘,浏览器本地计算,完全离线)
- 命盘展示、十二宫、四化、格局识别
- 古籍原典库阅读与搜索
- 合盘起盘(输入双方信息生成命盘)

**不可用(开源版本身不含后端):**

- AI 解读(`/api/interpret`)
- 合盘 AI 分析(`/api/heming`)

这两处按钮在 APK 内会提示接口不可用,不影响排盘主流程。

---

## 五、常见问题

**Q: 构建失败提示 Android SDK license 未接受?**
A: 工作流已用 `android-actions/setup-android@v3`,会自动接受许可。若仍失败,在 CI 加一步 `yes | sdkmanager --licenses`。

**Q: 想装到手机但被拦截?**
A: 这是 debug 签名的 APK,首次安装需在"设置 → 安全"里开启"允许安装未知来源"。若要上架应用商店,需改用正式签名密钥构建 release 版。

**Q: 应用图标/名称想改?**
A: 图标在 `android/app/src/main/res/mipmap-*`,名称在 `android/app/src/main/res/values/strings.xml` 的 `app_name`。

**Q: 不想用 GitHub Actions,想本地构建?**
A: 本机当前无 JDK 和 Android SDK。需先安装 JDK 17 + Android SDK 命令行工具并配置 `ANDROID_HOME`,然后在 `android/` 目录执行 `./gradlew assembleDebug`。云端方案省去了这一步。
