# 03 — 洁净室本地优先全栈重构与 Unslop 规范

## 1. 本地优先全栈基座（经过生产验证）

- **框架**：Next.js 15（App Router）+ React 19 + Tailwind CSS v4（`@tailwindcss/postcss`）+ `lucide-react` + `zustand`（`persist` 中间件）。
- **关键环境避坑（Node 22–25）**：
  - 配置文件一律使用 **`next.config.mjs`**（设置 `devIndicators: false`），**不要用 `next.config.ts`**；
  - `package.json` 锁定 **`"typescript": "5.8.3"`**（防止 TS 7.x 触发 Next 15 `fileExists` 崩溃）。
- **持久化状态演进安全**：
  - Zustand `persist` 必须带 `version` 与自定义 `merge(persisted, current)`；
  - 新增默认模型或字段时，把用户已保存的 `apiKey` / `baseUrl` / `model` 合并到最新默认引擎清单上，**绝不在版本升级时清空用户已填的 API Key**。

---

## 2. 开箱 Demo + BYO 多大模型适配层设计

### 核心原则
1. **领域严格对齐**：纯文本/GEO/研报类产品只内置文字大模型与 AI 搜索引擎，绝不强行塞入生图/生视频平台；视觉画布类产品再按需引入图像/视频适配器。
2. **零配置本地 Demo 模式**：首屏预置 100% 洁净室原创虚构数据（Fixture），无任何 API Key 时点击所有核心按钮都能跑通完整演示闭环，界面如实标注 `Demo` 而非伪装 `Live`。
3. **双通道密钥接入**：
   - **通道 1（浏览器 UI 配置弹窗）**：Key 仅存用户本机 `localStorage`，支持单引擎「测试连通」；
   - **通道 2（`.env.local` 环境变量）**：服务端统一兜底读取，同时提供只读 `GET /api/.../env-status` 接口**仅返回已配置的引擎 ID 数组**（绝不返回密钥值），让前端准确显示 `.env.local 已配置` 并放开测试按钮。
4. **必须支持的真实模型细节**：
   - 模型字段提供「**最新预设下拉 + 一键切换手动输入自定义 Model / Endpoint ID**」（解决火山方舟 `ep-xxxx` / Bot ID、Ollama 自定义 tag 与未来新模型无缝接入）；
   - **推理模型协议兼容**：对 `deepseek-reasoner` / `o1` / `o3` 省略 `temperature`；对 `kimi-k2.5` 遵循 `temperature: 1`；响应提取兼容 `message.content || message.reasoning_content`；
   - **多协议原生适配**：OpenAI 兼容 `/chat/completions` + Anthropic 原生 `/v1/messages`（智能兼容 `baseUrl` 结尾是否已带 `/v1`）+ Perplexity 原生 `citations[]` 解析 + Ollama 本机免密钥。
   - **项目数据无密钥备份**：内置一键导出/导入工作区 JSON，导出时严格剥离所有 API Key。

---

## 3. Unslop 视觉与交互打磨标准

洁净室复刻不是「套一层廉价 AI 紫渐变模板」，而是做出真正像顶级独立 SaaS 的克制界面：

- **色彩克制**：浅色工作台推荐高质感冷灰底（`#f5f7fa`）+ 纯白卡片（`#ffffff`）+ `1px` 极细边框（`border-black/[0.08]`）+ 深海军蓝主墨色（`#0f172a`）+ **单一清晰主强调色**（如钴蓝 `#1d4ed8`），语义色仅用于状态（绿/琥珀/红）。
- **排版与数据**：所有数字、百分比、位次、耗时、热度分一律加 `font-mono tabular-nums`；层级靠字号、字重与留白拉开，禁止卡片套卡片套卡片。
- **零 AI 模板味**：禁用发光阴影、紫色渐变文字、`New ✨` 徽章、Emoji 充当导航图标；自绘简洁几何 SVG 品牌标识。
- **实机目视验收**：构建启动后必须通过 `chrome-devtools` MCP 打开核心页面，执行 `take_screenshot` 并调用 `read_file` 目视检查按钮换行、截断、对比度与对齐，同时确认 `list_console_messages` 为 0 错误。
