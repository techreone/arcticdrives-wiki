# gamewiki-base — 单游戏攻略站模板

> 从 SiteForge 通用框架 fork 的**单游戏**攻略站底座（Next.js 15 静态导出 + MDX + Pagefind + 集中式 JSON-LD）。
> 融合：how-to-fish 站 43 提交实战（单游戏语义 / 广告位调优 / SEO 门禁 / 计算器 / 作战室）+
> AnvilWiki 模板方法论（codes 特型页 / 批量建页 / 挖词选品 / 保鲜审计 / 站内手册）。
> 单游戏、纯英文、无同意横幅（广告直载）。

## 快速开始（新站 5 步）

```bash
git clone <本模板仓> ../{游戏slug} && cd ../{游戏slug}
rm -rf .git && git init && git add -A && git commit -qm "init: fork gamewiki-base"
npm install
# ↓ 按下方【上线前检查清单】替换占位符，然后：
npm run sync:theme && npm run gen:brand
npm run build && npm run lint
```

## 目录契约

```
lib/site-config.ts          ← 品牌配置唯一来源（站名/域名/邮箱/游戏目录 GAME_SLUG/GSC 验证串）
theme.config.ts             ← 18 个外观 token（填完跑 npm run sync:theme 注入 globals.css）
lib/ads.ts                  ← 广告常量（6 个槽位；后台 9 个库存位；当前只开 SocialBar + Native，见 AD-POLICY）
lib/guides-nav.ts           ← 读 data/{GAME_SLUG}/nav.json（侧边栏+索引分组）
lib/calculators.ts          ← 读 data/{GAME_SLUG}/tools.json（工具注册表）
data/{GAME_SLUG}/           ← catalog.json（Hub 元数据）/ nav.json（分组）/ tools.json（工具）
content/{GAME_SLUG}/posts/  ← 文章（frontmatter 契约见 keywords/WRITING-SPEC.md §1）
app/guides/[slug]/          ← 文章路由（/guides 索引 + / 计算器）
keywords/                   ← 作战室（incoming 趋势 / gsc-raw / 处置清单 / intents / style-cards / WRITING-SPEC）
reference/                  ← 游戏事实源（解包数据 → facts.json → lib/game-data.ts，见 docs/reference-data.md）
docs/WRITING-PIPELINE.md    ← 写作流程：意图地图 / 范文精读 / 两遍写作 / 声音门禁
docs/handbook/              ← 26 课站内手册（建站→内容→上线→变现→运营）
.agent/skills/              ← find-keywords / new-article / batch-articles / update-codes
```

路由语义：`/`（游戏 Hub）、`/guides`（分组索引）、`/guides/[slug]`（文章）、
`/calculators`（工具索引）、`/calculators/[tool]`（工具）。

---

## ⛔ 上线前检查清单（逐项打勾，缺一不可）

### A. 配置文件

- [ ] `lib/site-config.ts`：`SITE_NAME` / `SITE_URL`（https://…，结尾无斜杠）/
  `CONTACT_EMAIL` / `SITE_TAGLINE` / `GAME_SLUG`（与 data/、content/ 目录同名）/
  `GSC_VERIFICATION`（GSC HTML 标记串，未配则不输出标记）
- [ ] `theme.config.ts`：18 token 全填 → `npm run sync:theme`
- [ ] `lib/ads.ts`：Adsterra 6 个槽位常量 / 后台 9 个库存位；**当前只开 SocialBar + NativeBanner，其余 `AD_UNITS_ENABLED=false`**（未填=不渲染；`node scripts/check-placeholders.mjs` 会软提示；策略见 `D:\Project\fleet-dash\AD-POLICY.md`）
- [ ] `scripts/indexnow-key.txt`：换成真实 IndexNow key（Bing Webmaster 生成）
- [ ] `package.json` 的 `name` 改为站点 slug
- [ ] 部署目标：确认 CF Pages 项目名（Workers 站确认 `wrangler.jsonc`），本地 `npm run build` +
  `npx wrangler@4 pages deploy out --project-name=<项目> --branch=main --commit-dirty=true`
  （**不走 GitHub Actions，`git push` 不等于部署**；见 `cf-deploy/LOCAL-DEPLOY.md`）

### B. 品牌资产（logo 与 favicon 由底座出厂冻结，不要重绘）

- [ ] **手柄标是唯一合法 logo/favicon**：`public/images/site/mark-256.{png,webp}`、`mark-512.{png,webp}`、`public/favicon-{16x16,32x32,48x48}.png`、`favicon.ico`、`apple-touch-icon.png` 随底座出厂即为标准件。
  **禁止 AI 重绘手柄、禁止换色、禁止生成 `mark.svg` / `favicon.svg`、禁止字母徽章。**
- [ ] `public/images/site/` 其余四件套（icon-256/logo-full/logo-text/og-default）由 `npm run gen:brand` 按站名与主题色生成（不碰手柄标）
- [ ] 校验：`node scripts/favicon/gate.mjs --no-svg --dir ./public` 必须 PASS（含标准标 md5 校验，换过就 FAIL）

### C. 内容占位（全部要删/重写）

- [ ] 删除 `data/sample-game/` 与 `content/sample-game/`（或改名后重写）
- [ ] 重写 `app/about/page.tsx`（E-E-A-T 核心页）——**样例带 PLACEHOLDER 横幅，lint 会拦**
- [ ] 重写 `app/privacy/page.tsx`（数据收集 + 广告 Cookie 说明）——同上
- [ ] 重写 `app/tos/page.tsx`——同上
- [ ] `data/{GAME_SLUG}/nav.json` 按游戏攻略结构分组；`tools.json` 登记工具（无则留空）
- [ ] `public/robots.txt` 由构建生成，无需改动（AI 放行已配置）；确认 sitemap.xml 由构建生成
- [ ] 首图接线后肉眼看一遍 `/guides`：卡片标题必须浮在图上（overlay 结构已内置；若被改回文档流会被图盖住）
- [ ] 无发布工具时删 `app/calculators/` + 顶栏 Calculators 入口（空工具页是薄页，占 sitemap 位无搜索价值；
  有工具时再加回；`tools.json` 留空数组，sitemap 生成是空安全的）
- [ ] 首页 hero 背景图存在（`welcome-hero` 引用的图缺失会 404 全黑，页面照常渲染所以门禁不拦，只能人眼看）

### D. 构建与部署门禁

```bash
npm run build                 # 绿 = sitemap/llms.txt/RSS/robots 已生成 + frontmatter 校验过
npm run lint                  # frontmatter + 内链 + 占位符硬门禁（法律三页未重写会红）
npm run check:chrome          # chrome 颜色门禁（子页头/面包屑/TOC/顶栏/侧栏禁止 zinc 与硬编码灰）
npm run check:seo             # Semrush 修复项回归
npm run check:audit           # 全量审计（发版前）
node scripts/check-internal-links.mjs --out out  # 产物断链（postbuild 已自动跑）
npm run refresh-audit         # 保鲜报告（codes >7 天 P0）
npm run indexnow  # 部署后提交收录；先确认线上 key 文件 200/内容一致，脚本会 preflight
```

- [ ] build 绿且页数正确（draft/哨兵不计入；零文章态有 `__no-guides-yet__` 哨兵页属预期）
- [ ] `lint` 通过（**这是硬门禁，占位符上线 = 白站**）
- [ ] `check:chrome` 通过（chrome 区只认 `var(--dark-*)` / `var(--grey-*)` / `var(--accent-main)`；build 已自动跑）
- [ ] 线上抽查 3 页渲染正确（含 1 篇 codes 页如有）
- [ ] GSC 提交域名 + sitemap；手动请求首页索引
- [ ] Bing Webmaster 导入

---

## SEO 基建说明（已内置，无需重复造）

| 能力 | 实现 | 备注 |
|---|---|---|
| JSON-LD | `lib/schema.ts`：Article/Breadcrumb/FAQ/VideoObject/HowTo | 集中组装，组件层调用；虚构评分已移除 |
| TDK/OG | `lib/seo.ts` + 各页 metadata | Title≤60 / Desc≤160 自查；短标题自动品牌后缀 |
| sitemap/llms/RSS/robots | prebuild 自动生成 | lastmod 取 frontmatter；draft/未发布工具排除 |
| AI 爬虫 | robots.txt 显式放行 GPTBot/ClaudeBot/PerplexityBot 等 | 勿拦 |
| 站内搜索 | Pagefind（postbuild 自动索引） | |
| frontmatter 校验 | `check-frontmatter.mjs`（prebuild 挂载） | description>160 直接 fail |
| 全文质量 | `lint-guides.py`（F01–F14/L01–L16，WRITING-SPEC 唯一标尺） | draft 跳过；F14 校验 codes 形状 |
| 占位符门禁 | `check-placeholders.mjs` | **上线前必跑**（产物残留硬拦，配置未填软提示） |
| 断链 | `check-internal-links.mjs`（源码+产物双模式） | postbuild 自动跑产物模式 |
| IndexNow | `npm run indexnow`（`submit-indexnow.mjs`） | **先部署 key 再提交**；脚本 preflight 线上 key，200 才算完成 |

## 已知地雷（沿用实战教训）

0. **IndexNow 必须先部署 key 再提交**：build/postbuild 阶段 key 文件还没上线就提交，Bing 会把该 key 记成验证失败，之后一直 403 `UserForbiddedToAccessSite`。模板已从 postbuild 移除自动提交；部署后跑 `npm run indexnow`，脚本会先校验线上文件 200 且内容一致。403 后只能换全新 key 重来，别重试旧 key。
1. 静态导出模式：`generateStaticParams` 空数组会炸构建 —— 零文章态靠 `__no-guides-yet__` 哨兵占位（首篇发布后自动消失）。
2. 字体本地化（public/fonts/）：别引 Google Fonts 外链——LCP 与 GDPR 双输。
3. 收录后 URL 永不改名；已有排名的页面先拉 GSC 定冻结名单（只做加法）。
4. 广告位只填 `lib/ads.ts`，别内联脚本；未配置=不渲染，不要留空盒子。
5. 草稿语义三处统一：`draft:true`（文章）/ `published:false`（工具）/ 导航无死 slug（refresh-audit 会报）。
6. 不编造：码/数值/按键/URL，无来源先 `draft:true`（WRITING-SPEC §0 红线）。
