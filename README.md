# dsh-plugin-agent-studio · 无边面板

[![DSH](https://img.shields.io/badge/DShader%20Harness-%E2%89%A50.3.0--rc.1-1d9e75)](https://github.com/DeepSeek-Harness)
[![ReTri](https://img.shields.io/badge/%E7%91%9E%E5%AE%9D%E5%AE%9D-ReTri-B8860B)](https://github.com/huanweide)

把 [agent工作室（agent-studio）](https://github.com/huanweide/agent-studio)画布嵌进 DSH：右侧栏「无边面板」tab，**默认收起**，鼠标扫过 GUI 左缘浮现入口，一键展开画布。画布、流程台、学习区，与终端/文件/浏览器同栏切换，一屏直达。

> 由 ReTri 驱动 · 数据全部留在本机 `studio-data/` 目录，不上传任何内容。

![agent工作室画布：分区、图卡、连线、批注与缩略图](assets/screenshot-canvas.png)

## 功能

| 入口 | 行为 |
|---|---|
| 右侧栏 tab「无边面板」 | 内嵌 agent-studio 画布（健康探测、服务地址可配、重载、新窗口） |
| 左缘悬停按钮 | 右栏默认收起；鼠标移到 GUI 左边缘中段，浮出画布按钮，点击展开右栏 |
| 服务离线 | 面板内显示启动引导（`node server.mjs`）与一键重试 |

- **不注册常驻按钮**：左侧栏底部保持干净，只有左缘 hover 才出现入口（v1.2）。
- **健康探测**：`/api/metrics` 4 秒超时，状态点三态（ probing / 在线 / 离线）。
- **服务地址可改**：默认 `http://127.0.0.1:8780`，localStorage 记忆。
- **配套本体 v1.6.0（2026-12-25）**：面板里直接得到 agent-studio 新能力——顶栏「图谱」三栏脑图（谁 → 功能 → 代码块/可交互 HTML 构想/实拍对照，表面只露短字段、点开看路径行段/代码片段/可交互构想/对照大图）、`atlas.node/link` 搭图、共享卡自动提醒双方 `agent.msg` 对齐；以及 v1.5 的 Agent 分类与工作树、越界写 409 + 说明、即时对接、工作室提醒、工位卡与产出总览、`agent.ask {to:"主人"}` 红点+提示音、成果免确认。插件仍是 iframe 壳，代码不变，更新 agent-studio 本体即可。

## 安装

### 前置

- DSH Desktop ≥ 0.3.0-rc.1（< 0.4.0-0）
- [agent-studio](https://github.com/huanweide/agent-studio) 本体（`node server.mjs` 启动，端口 8780）
- 建议：把 `node server.mjs` 加入开机自启（Windows 启动目录放一个静默 VBS 即可）

### 方式 A · DSH 插件 CLI（推荐）

```sh
dsh plugin --profile <你的profile名> add https://github.com/huanweide/dsh-plugin-agent-studio
```

### 方式 B · 固定版本 TGZ

到 [Releases](https://github.com/huanweide/dsh-plugin-agent-studio/releases) 下载 `dsh-plugin-agent-studio-<version>.tgz`，DSH 插件页面「从文件安装」或：

```sh
dsh plugin --profile <你的profile名> add ./dsh-plugin-agent-studio-1.3.1.tgz
```

### 方式 C · git 直装

```sh
git clone https://github.com/huanweide/dsh-plugin-agent-studio
cd dsh-plugin-agent-studio
dsh plugin --profile <你的profile名> add .
```

装完刷新 GUI：右侧栏 tab 条出现画布 chip；鼠标扫过左缘可见浮出入口。

## 架构

```
右侧栏 tab (sidebarRightTabs + sidebar.right.pane.tab 槽)
  └─ StudioPage：iframe 内嵌 agent-studio / 探测 / 设置
左缘悬停入口 (shell.overlay 槽)
  └─ EdgeLauncher：默认隐藏热区，hover 展开 → sidebarRight.openTab()
```

- `client.js` — 全部 UI 与注册逻辑（无构建步骤，纯 React.createElement）
- `cordis.patch.yml` — 空补丁占位（供市场校验 loader 兼容）
- `locale/zh.json` `en.json` — 面板文案

## Roadmap

- [ ] 学习区/流程台的深度适配（右栏窄屏布局）
- [ ] `studio_open` 时自动点亮 tab 图标
- [ ] 多 profile 安装向导

## 作者

**瑞宝宝 (huanweide)** · [agent-studio 本体](https://github.com/huanweide/agent-studio) · [知识库](https://github.com/huanweide)

## License

[MIT](LICENSE)
