# 04 — 第一性原理 Bug 排查与对抗式安全门禁

任何复刻项目在宣布完成或 `git push` 前，**必须完整走完以下 6 大对抗式检查项**。

---

## 1. 网络安全与 SSRF 对抗检查（所有用户可控 URL）

只要后端存在接受前端传入 URL 的接口（如模型 `baseUrl`、官网体检、Webhook 告警推送），必须按以下标准加固：

- **公网抓取接口（站点体检 / 网页抓取）**：
  - 禁止 `redirect: "follow"` 默认跟随——攻击者可通过公网 302 跳转至内网/云元数据绕过校验！必须使用 `redirect: "manual"`，并对每一跳 `Location` 重新校验公网地址（最多 2–3 跳）；
  - 封禁全部非公网段：`localhost`、`0.0.0.0`、`127.0.0.0/8`、`10.0.0.0/8`、`172.16–31.*`、`192.168.*`、`169.254.*`（AWS/GCP 元数据）、`100.64.0.0/10`（含阿里云元数据 `100.100.100.200`）、`::1`、`fc00:/fd00:`、`fe80:`、`::ffff:*`；
  - 响应体读取必须有硬字节上限（如 `512KB` 流式截断）+ `AbortSignal.timeout()`，防 OOM 与慢速连接耗尽。
- **模型代理与本地模型（Ollama / One-API）**：
  - 允许 `127.0.0.1` / 局域网以便本机运行 Ollama，但仍强制封禁云元数据 IP（`169.254.*`、`100.100.100.200`、`metadata.google.internal`、`fd00:ec2:`）与非 `http:/https:` 协议。
- **群机器人 Webhook 推送（企微 / 钉钉 / 飞书）**：
  - 强制 HTTPS + 官方域名精确白名单（`qyapi.weixin.qq.com`、`oapi.dingtalk.com`、`open.feishu.cn`、`open.larksuite.com`）。

---

## 2. 数据与指标完整性（第一性原理）

- **绝不用 API 报错污染业务 KPI**：某模型 Key 失效/429/超时时，绝不能写入一条「未提及」或「0 分」记录拉低真实统计率！必须拆分为 `results[]` 与 `errors[]` 返回并在界面提示。
- **批处理限流与透明截断**：并发请求设合理上限（如单批 ≤ 40 次），发生截断时必须返回 `truncated` 并在 UI 告知，绝不静默丢题。
- **评测条件可比性**：对比前后两轮指标时，应记录协议指纹（问句集 + 引擎 + 模型 + 联网模式 + 抽样数），条件不一致时明确警示，防止假阳性归因。
- **实体匹配反误判**：剥离 Markdown 链接目标 URL 与 HTML 标签后再匹配正文；拉丁品牌名加词边界防止子串误中（如 `Apple` 不命中 `Pineapple`）；否定词（`不推荐`、`不建议`）必须先于正面词剥离。

---

## 3. 状态管理与生命周期陷阱

- **切换主实体（品牌/项目）**：每个子页面必须监听 `activeBrandId`，自动重置当前选中的草稿、回填 URL、打开的抽屉和报错横幅，避免串数据。
- **删除主实体**：必须级联清理子表（问句、探测记录、稿件、口碑、行动项、体检报告），防止孤儿数据永久堆积在 `localStorage`。
- **JSON 解析鲁棒性**：调用大模型要求返回 JSON 时，先剥离 Markdown 代码块并截取最外层 `{ ... }` 再 `JSON.parse`，解析失败时平滑降级而非白屏 500。
- **异步报错反馈与剪贴板兜底**：每个 `fetch` 提交都必须有 `catch` 展示用户可读错误；`navigator.clipboard.writeText` 包裹 `try/catch`。

---

## 4. 构建、进程与提交前硬门禁

1. **防 `.next/` 竞态损坏**：执行 `npm run build` 前，**务必先停止同目录正在运行的 `next dev`**；构建 0 错误后再重新启动 `next dev`。
2. **自动化安全与洁净室扫描**：
   ```bash
   node <skill>/scripts/pre-push-audit.mjs "<project-dir>" --forbidden "<target-domain>,<private-brand>"
   ```
   确认：
   - 0 硬编码 API Key / Token；
   - 0 目标站私有域名或真实用户品牌名残留；
   - `.gitignore` 正确忽略 `.env*`、`.next/`、`node_modules/`；
   - 未误将 `next.config.ts` 或重型临时文件提交。
3. **Chrome 实机回归**：访问每个新增/改动的核心路由，确认 `list_console_messages`（error + warn）为空。
4. **仅在用户明确要求时 Push**：默认保存至本地目录，只有用户要求提交并推送时才执行 `git commit` & `git push`。
