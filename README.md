# Fast Web Template · 夜间前端工坊

[在线浏览工坊](https://tuonioooo.github.io/fast-web-template/) · [页面指令索引](./docs/指令/指令.md) · [维护指南](./AGENTS.md)

这是一个可浏览、可直接打开演示的前端模板合集。首页收录 35 个模板，其中 14 个有真实预览图。未配图的模板会显示缺图提示，仍可进入演示。

## 找到模板

| 工位 | 收录内容 |
| --- | --- |
| 图文卡片 | 艺术字体、母婴图文、通用卡片 |
| 数据与后台 | 管理面板、数据排行、统计卡片 |
| 视频封面 | 排版样式与在线封面生成器 |
| 网站与动效 | Filebase 与 Nova 产品落地页、个人博客、翻书和导航动效 |
| 工具与应用 | 网关、协议、图形工具及应用原型 |

- 从首页目录或底部进度尺跳到工位。点预览图或标题看详情，点「打开演示」在新标签页访问原页面。标有 CodePen 的作品跳转到原作者页面。
- 按 `/` 或点搜索按钮，输入名称、分类或多个空格分隔的关键词。可叠加分类和「只看收藏」筛选，按 Esc 关闭弹窗。
- 点星标收藏，再从顶部星标打开收藏夹。收藏和动效偏好保存在当前浏览器的站点存储中。存储受限时，刷新后可能丢失。
- 桌面滚动时背景随章节切换。窄屏使用分段静态背景。可通过顶部动效开关关闭镜头移动，系统开启减少动态效果时优先遵循系统设置。

## 项目结构

- [index.html](./index.html) 中的静态卡片是首页数据源。[工坊脚本](./assets/workshop/main.js) 读取卡片，生成目录、搜索和详情。[样式](./assets/workshop/style.css) 与六张场景图位于 `assets/workshop/`，模板截图位于 `assets/template-previews/`。
- `web/` 按主题保存网页模板，`app/` 保存应用原型。部分页面需要同目录资源或外部服务。
- `web/gateway/` 下的两个网关项目和 `web/svg-view/` 独立构建。首页链接到各自的 `dist/index.html`。
- `docs/` 保存设计指令、模板更新流程和[部署指南](./docs/部署指南.md)。

## 本地运行与验收

在仓库根目录使用 Python 3 启动静态服务，首页无需安装依赖或构建。

```sh
python -m http.server 3017 --bind 127.0.0.1
```

浏览器打开 `http://127.0.0.1:3017/`。搜索 Meta，查看详情并打开演示。收藏后刷新，确认星标保留。再检查窄屏、键盘导航和关闭动效后的章节跳转。按 Ctrl+C 停止服务。

项目站点使用 `/fast-web-template/` 前缀，请保留相对链接。推送到 `main` 会触发[发布工作流](./.github/workflows/deploy.yml)，直接上传仓库根目录，不代为构建子项目。

## 模板与源文件

表中也列出部分备份和未在首页展示的页面，首页数量按静态卡片统计。

| 类别 | 文件名 | 说明 |
|------|--------|------|
| 后台模板 | [meta_admin_dashboard.html](./web/admin_dashboard/meta_admin_dashboard.html) | Meta风格后台管理面板 |
| 后台模板 | [meta_admin_dashboard copy.html](./web/admin_dashboard/meta_admin_dashboard%20copy.html) | Meta风格后台管理面板备份 |
| 艺术卡片 | [沟通艺术卡片.html](./web/art_card/沟通艺术卡片.html) | 沟通主题艺术字卡片 |
| 艺术卡片 | [艺术卡片字体_103.html](./web/art_card/艺术卡片字体_103.html) | 柔和色调艺术字体卡片 |
| 艺术卡片 | [艺术卡片字体_104.html](./web/art_card/艺术卡片字体_104.html) | 现代风格艺术字体卡片 |
| 艺术卡片 | [艺术字体卡片_105.html](./web/art_card/艺术字体卡片_105.html) | 3D效果艺术字体卡片 |
| 母婴卡片 | [xhs01.html](./web/xhs_card/xhs01.html) | 温馨母婴知识卡片 |
| Cloudflare | [1.html](./web/cloudflare/1.html) | Cloudflare相关模板 |
| Cloudflare | [tls_encryption_process.html](./web/cloudflare/tls_encryption_process.html) | TLS 加密握手与密钥协商流程可视化 |
| 通用卡片 | [101.html](./web/common_card/101.html) | 左右分割通用卡片 |
| 通用卡片 | [102.html](./web/common_card/102.html) | 上下分割通用卡片 |
| 数据排行 | [2025彩礼前十排行.html](./web/rank/2025彩礼前十排行-83bd859755.html) | 2025年彩礼数据排行榜 |
| 数据排行 | [hunli.html](./web/rank/hunli.html) | 婚礼相关数据展示 |
| 3D 交互 | [3d-101.html](./web/3d/3d-101.html) | 3D 卡片动画生成器 |
| 视频封面 | [video_cover_1.html](./web/video_cover/video_cover_1.html) | 视频封面模板1 |
| 视频封面 | [video_cover_2.html](./web/video_cover/video_cover_2.html) | 视频封面模板2 |
| 视频封面 | [video_cover.html](./web/video_cover/video_cover.html) | 基础视频封面模板 |
| 视频封面 | [video_cover_generator.html](./web/video_cover/video_cover_generator.html) | 视频封面生成器 |
| 网站模板 | [web1.html](./web/video_cover/web1.html) | 基础网站模板1 |
| 网站模板 | [website.html](./web/video_cover/website.html) | 基础网站模板2 |
| 交互特效 | [floating_nav_fullscreen_1.html](./web/website/floating_nav_fullscreen_1.html) | 左侧悬浮导航满屏滚动特效：可折叠悬浮导航与四屏纵向切换，支持键盘、滚轮和触屏操作 |
| 交互特效 | [3D 书本翻页动画 · 经典版](./web/website/book-page-turn-original/index.html) | 点击封面开书，拖动页角翻页 |
| 交互特效 | [book_page_turn_1.html](./web/website/book_page_turn_1.html) | 3D 书本翻页动画：点击封面开书，支持前后翻页和键盘操作 |
| 博客模板 | [blog_1.html](./web/website/blog_1.html) | 个人博客模板1 |
| 应用模板 | [掌控习惯_106.html](./app/掌控习惯_106.html) | 掌控习惯应用页面 |
| 代理工具 | [protcol2sub.html](./web/proxy/protcol2sub.html) | 协议链接转订阅工具 |
| 代理工具 | [v2ray.html](./web/proxy/v2ray.html) | 多个 VMess/VLESS 节点映射为本地多个 SOCKS5 端口（适用于 Linux 无头系统） |
| 物流模板 | [1.html](./web/wuliu/1.html) | 物流信息展示页面 |
| 网关模板 | [gateway-architecture-visualizer/index.html](./web/gateway/gateway-architecture-visualizer/dist/index.html) | 网关架构可视化器：用于绘制和演示服务/网关拓扑 |
| SVG工具 | [svg-view/index.html](./web/svg-view/dist/index.html) | SVG可视化编辑和查看工具 |
| 交互特效 | [3D 书本翻页 · CodePen 原版](https://codepen.io/gokulramesh94/pen/rNeMyop) | gokulramesh94 的外部演示 |
| 实用工具 | [邮箱账号生成器](./web/tools/email_generator/email_generator.html) | 批量生成邮箱账号与规则组合 |
| 实用工具 | [国家与地区短信验证码支持情况](./web/tools/codex_oauth2_sms/codex_oauth2_sms.html) | 查询支持范围 |
| 网关模板 | [Nginx 动态示例](./web/gateway/nginx-gateway-example/dist/index.html) | 网关请求日志和错误监控 |
| 网站与动效 | [Filebase 文件同步服务落地页](./web/website/filebase-sync-landing.html) | 展示差量同步、加密说明和三档套餐 |
| 网站与动效 | [Nova 团队协作平台展示页](./web/website/nova-platform-landing.html) | 展示产品首屏、指标面板、定价和任务卡片 |

这两页是静态产品展示模板，可通过 Pricing 跳到定价区。原稿中的部分按钮或链接仅供展示，未接入注册、支付或后台服务。
