# 🍃 薄荷工坊 / Mint Atelier

<div align="center">

**小红书 AI 内容创作工作台 — 从关键词到可发布草稿，一站式生成**

[![Version](https://img.shields.io/badge/version-2.0.0-mintgreen)](package.json)
[![React](https://img.shields.io/badge/React-19.2-blue?logo=react)](https://react.dev)
[![Vite](https://img.shields.io/badge/Vite-6.4-purple?logo=vite)](https://vitejs.dev)
[![License](https://img.shields.io/badge/license-MIT-green)](LICENSE)

</div>

---

## ✨ 什么是薄荷工坊？

`薄荷工坊 / Mint Atelier` 是一个**桌面端 Web App**，帮助小红书创作者通过 AI 辅助完成从「关键词」到「可发布内容草稿」的完整创作流程。

你只需输入账号人设和创作关键词，系统会逐步帮你搜索热门参考、生成选题、撰写文案、设计封面 Prompt，并最终生成 PNG 封面图。全程支持**手动逐步确认**或**一键自动化生成**。

<img width="100%" alt="薄荷工坊主界面" src="docs/screenshot.png" />

> 💡 应用界面为本地 Web 页面（`http://127.0.0.1:52880`），运行在桌面浏览器中。不依赖任何云端服务即可使用本地 AI 路线。

---

## 🎯 核心功能

| 模块 | 说明 |
|---|---|
| 🔍 **热门搜索** | 通过本机 `xhs` CLI 搜索小红书热门内容，支持分页浏览 |
| 📚 **RAG 知识库** | 手动勾选搜索结果加入本地参考库，数据持久化不丢失 |
| 💡 **选题生成** | AI 基于人设 + 关键词 + RAG 生成 10 个结构化选题 |
| ✍️ **文案撰写** | 生成 5 篇小红书文案，含 `#话题名称[话题]#` 格式标签 |
| 🎨 **封面 Prompt** | 生成 5 份封面描述（自动排除真人/脸/手/动物） |
| 🖼️ **封面图生成** | 通过 AI 图片模型生成 PNG 封面图，本地临时托管 |
| 🤖 **自动化生成** | 一键串行完成搜索→入库→选题→文案→Prompt→封面图 |
| 💾 **草稿项目管理** | 保存/加载/新建/删除草稿项目，输入和 RAG 数据持久化 |
| ⚙️ **双模型路线** | 文案和图片模型独立配置，支持本地 Codex CLI 和云端 OpenAI API |
| 🛡️ **风控边界** | 所有操作用户主动触发，不做自动发布/点赞/评论/关注 |

---

## 🏗️ 技术架构

```
┌─────────────────────────────────────────────────────┐
│                   薄荷工坊 v2.0                       │
├──────────────┬──────────────────┬───────────────────┤
│  左侧导航     │    中间创作区      │   右侧配置栏       │
│  · 品牌       │  · 概览面板        │  · 文案模型配置     │
│  · 创作者资料  │  · 人设关键词输入   │  · 图片模型配置     │
│  · 流程进度    │  · 热门搜索 (分页)  │  · 状态与错误提示   │
│  · 草稿项目    │  · RAG 入库 (持久化)│  · 错误覆盖检查     │
│              │  · 选题候选 (10)    │                   │
│              │  · 文案草稿 (5)     │                   │
│              │  · 小红书预览       │                   │
│              │  · 封面 Prompt (5)  │                   │
│              │  · 封面图结果       │                   │
├──────────────┴──────────────────┴───────────────────┤
│                    后端 API 层                        │
│  /api/xhs/search    /api/codex/*    /api/cloud/*     │
│  xhs CLI adapter    Codex CLI        OpenAI API      │
│                     executor          forwarder       │
└─────────────────────────────────────────────────────┘
```

### 技术栈

| 层 | 技术 |
|---|---|
| 前端框架 | React 19.2 + Vite 6.4 |
| 样式方案 | CSS Modules-free，Pastel 3D Claymorphism |
| 后端 API | Vite middleware（Node.js），零依赖服务器 |
| AI 文本生成 | 本地 Codex CLI `codex exec` / 云端 OpenAI-compatible `POST /chat/completions` |
| AI 图片生成 | 本地 Codex CLI `image_gen.imagegen` / 云端 OpenAI-compatible `POST /images/generations` |
| 小红书搜索 | 本机 `xhs` CLI（xiaohongshu-cli） |
| 数据持久化 | 浏览器 `localStorage`（人设/关键词/模型配置/RAG/草稿项目） |
| 图片托管 | 临时本地托管 `/generated/covers/*.png` |

---

## 🚀 快速开始

### 前置条件

- **Node.js** ≥ 18
- （可选）**Codex CLI** — 用于本地 AI 生成路线
- （可选）**xhs CLI** — 用于小红书热门搜索（需先运行 `xhs login` 登录）
- （可选）**OpenAI-compatible API Key** — 用于云端 AI 生成路线

### 一键启动

**macOS：** 双击 `启动薄荷工坊.command`

**Windows：** 双击 `启动薄荷工坊.bat`

脚本会自动安装依赖并打开 `http://127.0.0.1:52880`。

### 命令行启动

```bash
# 固定地址启动（推荐，确保 localStorage 缓存一致）
npm run launch:fixed

# 开发模式（免构建）
npm run launch:dev

# 仅构建检查
npm run build

# 构建后预览
npm run deploy:local
```

### 环境变量

| 变量 | 默认值 (macOS) | 说明 |
|---|---|---|
| `CODEX_CLI_PATH` | `/opt/homebrew/bin/codex` | Codex CLI 可执行文件路径 |
| `XHS_CLI_COMMAND` | `/Users/ice/.local/bin/xhs` | xhs CLI 可执行文件路径 |
| `XHS_COOKIE_SOURCE` | `none` | xhs CLI Cookie 来源 |

Windows/Linux 用户：默认值自动适配，详见 `server/config.mjs`。

覆盖方式：
```bash
# 方式一：命令行临时覆盖
CODEX_CLI_PATH=/path/to/codex npm run launch:fixed

# 方式二：复制 .env.example 为 .env 并修改
cp .env.example .env
```

---

## 📖 使用流程

### 手动逐步模式

1. 输入**账号人设**（如"26 岁轻熟风穿搭博主"）和**创作关键词**
2. 点击「搜索热门内容」获取小红书参考
3. 勾选有价值的搜索结果，点击「加入 RAG」
4. 点击「生成选题」→ 从 10 个候选中选择 1 个
5. 补充**撰写思路**，点击「生成文案」→ 从 5 篇中选择 1 篇
6. 点击「生成 Prompt」→ 从 5 份中选择 1 份
7. 点击 Prompt 卡片生成 PNG 封面图

### 自动化模式

填写人设、关键词和撰写思路后，点击「自动化生成」— 系统串行完成搜索、模型决策入库、生成选题、选择选题、生成文案、选择文案、生成 Prompt、选择 Prompt、生成封面图。所有选择结果保留可见选中态。

---

## 🎨 视觉风格

本项目采用 **Pastel 3D Claymorphism** 设计语言：

- 马卡龙色系（薄荷绿、奶油白、浅紫、粉红、淡黄、薰衣草紫）
- 24-32px 大圆角黏土面板 + 柔和内/外阴影
- 3D soft icon 和胶囊按钮
- 三列独立滚动布局，1440×900 设计基准

详见 [`docs/DESIGN.md`](docs/DESIGN.md)。

---

## 📁 项目结构

```
xiaohongshu-assistant/
├── src/                      # 前端源码
│   ├── App.jsx               # 主应用组件（~1500 行，全部业务逻辑）
│   ├── codexClient.js        # API 客户端（fetch 封装）
│   ├── main.jsx              # React 入口
│   └── styles.css            # 全局样式（Pastel 3D Claymorphism）
├── server/                   # Vite middleware 后端
│   ├── config.mjs            # 集中配置（平台感知路径）
│   ├── codex/
│   │   ├── api.mjs           # API 路由分发
│   │   ├── prompts.mjs       # Prompt 工程（选题/文案/Prompt/决策）
│   │   ├── runCodex.mjs      # Codex CLI 进程管理
│   │   ├── cloudProvider.mjs # OpenAI-compatible API 客户端
│   │   ├── coverImage.mjs    # 封面图生成 + PNG 托管
│   │   └── validation.mjs    # 请求校验 + 响应归一化
│   └── xhs/
│       └── runXhs.mjs        # xhs CLI 搜索适配器
├── scripts/
│   └── start-fixed.mjs       # 固定端口启动脚本
├── public/assets/            # 3D 风格静态资源
├── docs/                     # 文档
│   ├── SPEC.md               # 产品规格说明
│   ├── DESIGN.md             # 视觉设计规范
│   ├── VERIFICATION.md       # 构建与验证清单
│   └── QA_LOG.md             # QA 记录
├── AGENTS.md                 # AI Agent 项目契约
├── CHANGELOG.md              # 版本更新日志
└── package.json
```

---

## 🔒 风控边界

- 搜索、RAG 入库、文本生成、封面图生成**必须由用户主动点击触发**
- 「自动化生成」视为本次串行流程的一次完整确认，不做后台轮询
- **不做**自动发布、自动点赞、自动评论、自动收藏、自动关注、自动私信或自动批量采集
- 封面 Prompt 默认排除真人、脸、手和动物
- 生成内容要求真实、具体、有信息量，避免空洞夸张和虚假体验

---

## 📚 文档索引

| 文档 | 内容 |
|---|---|
| [`docs/SPEC.md`](docs/SPEC.md) | 完整产品规格，含 15 个功能模块定义 |
| [`AGENTS.md`](AGENTS.md) | AI Agent 项目契约、边界和修改规则 |
| [`docs/DESIGN.md`](docs/DESIGN.md) | Pastel 3D Claymorphism 视觉规范和组件语言 |
| [`docs/VERIFICATION.md`](docs/VERIFICATION.md) | 构建、截图和交互验证清单 |
| [`docs/QA_LOG.md`](docs/QA_LOG.md) | 最近 QA 记录和当前状态 |
| [`CHANGELOG.md`](CHANGELOG.md) | 版本更新历史 |

---

## 📄 License

MIT — 本项目仅供学习和内容创作辅助使用。请遵守小红书平台相关协议。
