# hiccai-res

**SaaS 逆向研究 → 洁净室本地优先全栈复刻 → Unslop 打磨 → 第一性原理对抗式审查** 一体化 Agent Skill。

融合了 [alextnetto/res](https://github.com/alextnetto/res) 严谨的 L1–L4 浏览器操作安全矩阵、证据分级知识库与脱敏脚本，并补齐了从「文档研究」到「可本地一键运行的洁净室全栈产品（Demo + BYO 多大模型适配 + 开源算法融合 + 安全交付）」的完整实战工程闭环。

## 核心能力

1. **零事故浏览器逆向**：支持挂载本机已登录 Chrome（`chrome-devtools-mcp --autoConnect`），严格执行 `L1–L4` 安全分级与 `A0–A5` 写入门禁，不触碰生产数据、不发外部通知、不擅自同意法律条款。
2. **隐藏工作流深度挖掘**：除常规菜单测绘外，强制巡检二级导航、`/help` 使用手册、状态机边界与准入壁垒，拒绝只看营销页猜功能。
3. **洁净室本地优先全栈重构**：内置 Next.js 15 + React 19 + Tailwind v4 + Zustand 迁移规范、开箱 Demo + BYO 多模型适配层（UI Key + `.env.local` 双通道 + 自定义 Endpoint ID），以及 Node 25 兼容性避坑指南。
4. **开源精华融合 SOP**：支持浅克隆参考 GitHub 仓库、甄别高杠杆算法模块并剔除重型多租户冗余，用纯 TypeScript 洁净室重写融合。
5. **自动化交付前审查脚本**：内置 `init-re-kb.mjs`、`check-re-kb.mjs` 与 `pre-push-audit.mjs`（自动扫描密钥泄漏、目标产品隐私词残留、SSRF 风险与 `.gitignore` 合规性）。

## 安装方式

### 一键自动安装（推荐）

```bash
git clone https://github.com/laixi969-coder/hiccai-res.git
cd hiccai-res
bash install.sh
```

脚本会自动检测并支持安装至以下平台：
- **Antigravity / Gemini**：`~/.gemini/config/skills/hiccai-res`
- **Claude Code**：`~/.claude/skills/hiccai-res`
- **Cursor**：`~/.cursor/skills/hiccai-res`
- **OpenAI Codex**：`~/.codex/skills/hiccai-res`

### 手动安装（以 Antigravity 为例）

```bash
git clone https://github.com/laixi969-coder/hiccai-res.git ~/.gemini/config/skills/hiccai-res
```

## 使用示例

安装完成后，在对话中直接触发 `/hiccai-res` 或自然语言描述需求：

```text
/hiccai-res 我已经在 Chrome 登录了 https://example-saas.com，帮我只读逆向它的界面、完整工作流和 Skill，做成一个本地可运行的洁净室版本，支持自己填大模型 API，最后做对抗式审查并推到我的 GitHub 仓库。
```

## 目录结构

```text
hiccai-res/
├── SKILL.md                           # 主控技能规范（Agent Skills Open Standard）
├── README.md                          # 说明文档
├── install.sh                         # 跨平台一键安装脚本
├── references/                        # 按需加载深度参考手册
│   ├── 01-safety-and-chrome.md        # L1-L4 安全分级、Chrome --autoConnect 与弹窗处置
│   ├── 02-recon-and-extraction.md     # 7 阶段测绘、证据分级与隐藏工作流挖掘
│   ├── 03-cleanroom-rebuild.md        # 洁净室全栈蓝图、BYO 多模型适配与 Unslop 规范
│   ├── 04-adversarial-audit.md        # 第一性原理 Bug 排查与对抗式安全门禁
│   └── 05-oss-fusion-guide.md         # 开源参考仓库精华融合指南
├── scripts/                           # 可直接执行的 Node.js 与页面采集脚本
│   ├── init-re-kb.mjs                 # 初始化逆向研究知识库
│   ├── check-re-kb.mjs                # 校验知识库完整性与未关闭台账
│   ├── pre-push-audit.mjs             # 推送前密钥/隐私/SSRF/配置自动化巡检
│   └── page/                          # 零副作用浏览器页面脚本
│       ├── inventory.js               # 路由、导航、组件与技术栈盘点
│       ├── tokens.js                  # 颜色、字号、圆角、阴影 Design Token 提取
│       ├── api-shapes.js              # 被动只读接口路径与 JSON 结构记录器
│       └── mask.js                    # 截图前 PII 与敏感词实时脱敏遮罩
└── templates/                         # 知识库与重构交付模板
    ├── 00-charter.md
    ├── STATUS.md
    └── BUILD-BRIEF.md
```

## 致谢与合规声明

- 安全等级（L1–L4）、操作分类（A0–A5）、台账机制与知识库结构灵感来自 [alextnetto/res](https://github.com/alextnetto/res)。
- 本技能严格遵循洁净室原则：仅基于可公开访问或用户自有账号的外部行为进行研究与原创实现，禁止绕过权限控制、破解反爬/验证码、盗用源码或侵害第三方知识产权。
