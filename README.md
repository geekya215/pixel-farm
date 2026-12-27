# Pixel Farm · 像素农场

一个纯前端、可部署到 Cloudflare Pages 的像素风格互动农场。

## 功能
- 春夏秋冬根据浏览器本地日期自动切换
- 展示本地日期、星期和时间
- 点击农舍、菜园、池塘、林间小径打开互动弹窗
- 响应式布局，支持桌面和手机
- CSS 绘制场景，不依赖游戏素材或图片资源

## 本地运行

需要 Node.js 18 或更高版本。

```bash
npm install
npm run dev
```

打开终端提示的本地地址即可预览。

## 构建

```bash
npm run build
npm run preview
```

构建产物位于 `dist/`。

## 部署到 Cloudflare Pages

1. 将项目推送到 GitHub。
2. 在 Cloudflare Dashboard 进入 Workers & Pages。
3. 创建 Pages 项目并连接 GitHub 仓库。
4. 设置：
   - Framework preset: Vite
   - Build command: `npm run build`
   - Build output directory: `dist`
5. 保存并部署。

之后每次推送代码，Cloudflare Pages 都会自动重新构建。

## 季节规则

按浏览器本地日期月份划分：
- 3–5 月：春季
- 6–8 月：夏季
- 9–11 月：秋季
- 12–2 月：冬季

## 说明
音乐开关目前只是 UI 占位，不会播放音频。项目没有后端服务，也不收集用户数据。
