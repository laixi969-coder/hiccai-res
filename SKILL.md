---
name: hiccai-res
description: >-
  End-to-end SaaS reverse-engineering and clean-room local-first full-stack rebuild
  skill combining safe live-browser exploration (alextnetto/res L1-L4 safety model,
  Chrome DevTools MCP --autoConnect, evidence-tagged KB) with production clean-room
  Next.js implementation, BYO multi-LLM adapter hub, OSS algorithm fusion, Unslop UI
  craft, and first-principles adversarial security auditing. Use when the user asks to
  reverse-engineer a web SaaS product (in a logged-in Chrome browser or public URL),
  replicate its UI/workflows/skills into a locally runnable app with Demo+Live API
  modes, cherry-pick algorithms from a reference GitHub repo, or audit and push a
  clean-room rebuild. Triggers: hiccai-res, 逆向网站, 复刻SaaS, 逆向复刻,
  reverse engineer saas, clone web app, clean-room rebuild.
license: MIT
metadata:
  author: hiccai (laixi969-coder)
  version: 1.0.0
  inspired_by: https://github.com/alextnetto/res
compatibility: >-
  Agent Skills Open Standard (SKILL.md): Antigravity, Claude Code, Cursor,
  OpenAI Codex CLI, Windsurf, Gemini CLI.
---

# /hiccai-res — SaaS 逆向研究 → 洁净室全栈复刻 → 对抗式交付

将 **安全只读逆向研究（融合 `alextnetto/res` 安全矩阵与证据知识库）** 与 **洁净室本地优先全栈重构（Demo + BYO 多大模型适配 + Unslop 视觉打磨 + 第一性原理对抗式审查 + GitHub 交付）** 贯通为一条可重复、零事故的标准化工程流水线。

---

## 铁律（Absolute Rules）

1. **绝不破坏用户生产数据，绝不触达外部真人**：默认 `L4` 只读观察；任何可能发邮件/通知/消耗付费额度/接受法律条款/修改正式草稿的操作（`A5`）一律禁止，除非用户明确书面授权。
2. **绝不搬运目标产品源码、静态素材或用户私有数据**：所有代码、图标、演示数据（Fixture）必须 100% 洁净室原创重写，禁止出现目标站域名、真实账号品牌名或未脱敏截图。
3. **先见真后台，不靠营销页猜工作流**：遇到未完成引导页重定向或条款弹窗，如实告知用户并给出清晰选项（由用户进后台，或被动只读解析背后路由结构），绝不把猜想包装成已实测能力。
4. **先过第一性原理与对抗式安全门禁，再提交推送**：所有用户可控 URL 必须具备防 SSRF + 禁重定向绕过 + 响应体积上限；API 失败绝不污染业务指标；推送前必须跑通 `npm run build`、密钥/隐私扫描与 Chrome 零报错实机巡检。

---

## 触发场景与排除边界

**何时启用：**
- 用户提供已登录的 Chrome 标签页或目标 SaaS 网址，要求逆向界面、业务流程、工作流、Skill 或交互并复刻为本地可运行产品。
- 需要把某个开源参考仓库中的核心算法/工程机制择优融合进洁净室项目。
- 需要对已完成复刻的 Web 应用进行对抗式 Bug 排查、安全加固并推送至 GitHub。

**何时不启用：**
- 已有完整目标源码（直接读源码）；原生二进制/Electron 逆向（用专业反编译工具）；仅询问某网站单个静态页面的文案。

---

## 8 阶段全链路工作流

```text
Phase 0: 范围定界 & 浏览器接入   → 明确目标模式（纯研究 KB / 洁净室重构）、模型域边界、连接 Chrome
Phase 1: 安全建档 & 公开侦察     → 确定安全等级 L1-L4、初始化 KB、抓取公开文档与准入壁垒
Phase 2: 实屏全域测绘（被动只读） → 遍历一级/二级导航、/help 手册、核心工作台、设计 Token 与隐藏抽象
Phase 3: 深度工作流与规则提取     → 拆解状态机、边界条件、核心领域模型与 Skill 规范
Phase 4: 开源精华融合（可选）     → 浅克隆参考仓库至 scratch，甄别高杠杆算法，剔除重型 SaaS 冗余
Phase 5: 洁净室本地优先重构       → Next.js + 本地持久化 + 开箱 Demo + BYO 多大模型适配层
Phase 6: Unslop 视觉与交互打磨    → 去 AI 模板味、单主色克制层级、Chrome 实机截图目视校核
Phase 7: 第一性原理对抗审查 & 交付 → 安全/逻辑/指标/状态全检 → 构建零错 → 隐私扫描 → Commit & Push
```

### Phase 0：范围定界与 Chrome 接入（必检）
1. **确认产物形态**：仅产出研究知识库（KB + `REPORT.html`），还是直接构建本地可运行的全栈应用（明确保存目录与是否推送 GitHub）。
2. **确认模型域边界（防过度设计）**：明确项目到底需要「纯文字大模型 / AI 搜索引擎」还是「生图/生视频模型」，**绝不往纯文本产品里塞图像/视频适配层**。
3. **连接已登录 Chrome**：优先使用 `chrome-devtools` MCP 的 `--autoConnect` 挂载用户本地已登录浏览器，严禁索要用户密码或绕过 CAPTCHA/2FA。详见 [references/01-safety-and-chrome.md](references/01-safety-and-chrome.md)。

### Phase 1：安全分级（L1–L4）与知识库初始化
- 严格遵循 `L1（独立测试号）> L2（独立工作区）> L3（沙盒容器）> L4（生产只读，默认）` 与 `A0–A5` 操作权限矩阵。
- 运行初始化脚本建立持久化知识库（防止上下文截断失忆）：
  ```bash
  node <skill>/scripts/init-re-kb.mjs --product "<ProductName>" --dir "<target-kb-dir>"
  ```
- 遇到引导未完成重定向（如 `/` 跳转 `/new-brand`）或「条款更新」模态框：
  - **绝不擅自替用户勾选协议或清空草稿**；
  - 可用 `evaluate_script` 只读读取 DOM 中已渲染的导航链接与结构；
  - 向用户如实说明「已实屏看到的部分 vs 尚未进入后台的部分」，提供「方式 A：用户点击进后台后我再只读巡检 / 方式 B：用户明确授权代点」。

### Phase 2–3：实屏测绘与隐藏工作流挖掘
按 [references/02-recon-and-extraction.md](references/02-recon-and-extraction.md) 执行：
1. **先找全局地图**：优先查看一级导航支柱、二级子菜单、以及产品自带的 **`/help` 使用手册 / 引导页**——这往往直接揭示产品的完整 SOP 与核心抽象（例如事实卡、核对台、行动排期、效果复测）。
2. **被动页面脚本采集**：注入 `scripts/page/inventory.js`（路由/组件/技术栈）、`scripts/page/tokens.js`（颜色/字号/圆角/阴影）、`scripts/page/api-shapes.js`（仅读接口结构），截图前在 L3/L4 运行 `scripts/page/mask.js` 脱敏。
3. **证据分级标注**：每条结论必须附 `[obs]`（实屏所见）、`[net]`（抓包结构）、`[doc]`（公开文档）或 `[inf Q-###]`（待确认推断）。

### Phase 4：开源参考仓库融合（当用户提供参考 Repo 时）
按 [references/05-oss-fusion-guide.md](references/05-oss-fusion-guide.md) 执行：
- 使用 `git clone --depth 1 <repo> <scratch-dir>` 浅克隆到临时目录；
- 列出高价值核心算法模块 vs 重型商业 SaaS 冗余（如多租户计费、TOTP MFA、重型数据库锁）；
- 仅将高杠杆、纯逻辑、零重依赖的核心算法用 TypeScript 洁净室重写融入目标项目，并补充单元测试断言。

### Phase 5–6：洁净室全栈重构与 Unslop 打磨
按 [references/03-cleanroom-rebuild.md](references/03-cleanroom-rebuild.md) 执行：
- **推荐技术栈**：Next.js 15（App Router）+ React 19 + Tailwind CSS v4 + Zustand（`persist` 带 `version` 与 `merge` 迁移，升级不丢用户 API Key）。
- **环境避坑**：Node 22–25 + Next 15 环境一律使用 `next.config.mjs`（禁用 `next.config.ts`）并锁定 `typescript@5.8.3`。
- **Demo + BYO Live 双模式**：
  - 本地 0 配置即可体验全链路（使用 100% 原创虚构品牌/场景 Fixture）；
  - 配置中心支持 UI 填 Key（存本机浏览器）+ `.env.local` 环境变量双通道，提供只读 `/api/.../env-status` 仅返回已配置 ID（绝不回传密钥原文）；
  - 模型输入框支持「最新模型下拉 + 一键切手动输入自定义 Model / Endpoint ID（如火山方舟 `ep-xxxx` 或 Bot ID）」。
- **Unslop 视觉规范**：单主色强调、清晰表面层次、数字一律 `tabular-nums`、定制简洁 SVG Logo、零紫色霓虹/渐变文字/无意义装饰徽章；必须通过 Chrome `take_screenshot` + `read_file` 目视验收。

### Phase 7：第一性原理对抗式审查 & 交付门禁（不可跳过）
按 [references/04-adversarial-audit.md](references/04-adversarial-audit.md) 逐项排查：
1. **SSRF 与外部请求加固**：所有 LLM Base URL / 网页审计 / Webhook 接口必须校验协议与主机，公网抓检强制 `redirect: "manual"` + 逐跳校验私有/回环/元数据/CGNAT IP 段 + 读取字节硬上限（≤512KB）；群机器人 Webhook 走官方域名白名单。
2. **指标与状态完整性**：API 调用失败必须隔离至 `errors[]`，严禁写入假失败样本污染统计指标；切换品牌/项目时自动重置页面选中状态；删除主实体时级联清理子记录。
3. **推理模型协议兼容**：对 `deepseek-reasoner` / `o1` / `o3` 省略 `temperature`，对 `kimi-k2.5` 遵守 `temperature: 1`，响应文本兼容 `reasoning_content` 兜底，Anthropic 端点智能归一化 `/v1/messages`。
4. **构建与扫描门禁**：
   - 先停止同目录正在运行的 `next dev`（防止 `.next/` 竞态损坏），执行 `npm run build` 确认 0 错误 0 警告；
   - 运行自动化安全与隐私扫描：
     ```bash
     node <skill>/scripts/pre-push-audit.mjs "<project-dir>" --forbidden "<target-domain>,<private-brand>"
     ```
   - 重启 `next dev`，在 Chrome 中遍历核心页面确认 0 控制台报错；
   - 仅当用户要求推送时执行 `git commit` 与 `git push origin main`。

---

## 按需加载参考文档（Progressive Disclosure）

- 安全分级、Chrome `--autoConnect` 与引导/弹窗处理：[references/01-safety-and-chrome.md](references/01-safety-and-chrome.md)
- 7 阶段知识库测绘、证据标注与隐藏工作流挖掘：[references/02-recon-and-extraction.md](references/02-recon-and-extraction.md)
- 洁净室全栈重构蓝图、BYO 多模型适配与 Unslop 规范：[references/03-cleanroom-rebuild.md](references/03-cleanroom-rebuild.md)
- 第一性原理 Bug 排查与对抗式安全交付清单：[references/04-adversarial-audit.md](references/04-adversarial-audit.md)
- 开源仓库精华审计与算法融合指南：[references/05-oss-fusion-guide.md](references/05-oss-fusion-guide.md)
