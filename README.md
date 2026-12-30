# Watermelonabc's Homepage

一个简单快速的个人主页

- ⚡ 基于 Astro 的现代前端体验和超快加载速度
- 🚀 基于 Swup 的多页面过渡，提供丝滑的浏览体验
- </> 基于 WebTUI 的 CSS 样式设计，将 TUI 之美带到浏览器
- 🐱 使用 Catppuccin 配色，柔和舒缓
- ☀️/🌙 支持自动/亮色/暗色三种模式，呵护眼睛
- 📱 良好的响应式设计，适配桌面端、平板和移动设备

![Lighthouse Score](asset/Lighthouse_2026-12-26.webp)

Yeppppp!

## 页面

- 欢迎页 (`/`)：站点入口与个人概览
- 我的服务页 (`/services/`)：部署和维护的服务列表
- 关于页 (`/about/`)：个人信息、设备、技能、经历与联系方式
- 404 页 (`/404`)：未找到页面时的提示与返回入口

## 技术栈

- [Astro](https://astro.build/)
- [Bun](https://bun.sh/)
- [Oxc](https://oxc.rs/)（Oxlint、Oxfmt）
- [Swup](https://swup.js.org/)
- [WebTUI](https://webtui.ironclad.sh/)

## 开发

```sh
bun install
bun run dev
```

代码检查与格式化使用 Oxc 工具链：Oxlint 负责 lint，Oxfmt 负责格式化 `.astro`、CSS、TypeScript、JSON 与 Markdown 等文件。

常用检查与构建命令：

```sh
bun run check
bun run lint
bun run format:check
bun run build
bun run preview
```

`bun run format` 与 `bun run lint:fix` 可以直接应用格式化和可自动修复的 lint 建议。

站点文案、导航、服务列表与联系方式集中在 `src/data/site.ts`，全局样式位于 `src/styles/global.css`。

## Credits

[IroncladDev](https://github.com/IroncladDev) 的 [WebTUI](https://webtui.ironclad.sh/) 为本项目的视觉体验建立了良好基础。

[Catppuccin](https://catppuccin.com/) 是我最经常使用的配色！

“关于”页的“设备”部分灵感来自 [OrangeMint 的博客](https://www.orange-mint.com/about-me)

## License

Copyright (c) 2026 rt265

代码（模板、组件、样式、脚本与配置）以 MIT 协议授权，详见 [LICENSE](LICENSE)。

站点内容保留所有权利 (All Rights Reserved)，涵盖站点文案、个人信息、服务列表与站点图标。

第三方依赖、字体与图像遵循各自的许可协议。
