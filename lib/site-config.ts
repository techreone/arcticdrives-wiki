// ── 站点配置：唯一事实来源（Single Source of Truth）────────────────────────
// 新站上线前必须替换所有 PLACEHOLDER_ 值。检查命令：
//   node scripts/check-placeholders.mjs   （构建产物扫描，必须 0 命中）

/** 站点品牌名（页头/页脚/TDK/JSON-LD publisher） */
export const SITE_NAME = 'Arctic Drive Wiki'

/** 正式域名（含协议，结尾无斜杠）。本地开发可临时用 http://localhost:3000，上线前必须改回正式域 */
export const SITE_URL = 'https://arcticdrives.wiki'

/** 双子站地址与站名（攻略站 ↔ 数据站）。留空则 [!twin] 面板只展示说明，不渲染外链按钮。 */
export const TWIN_SITE_URL = ''
export const TWIN_SITE_NAME = ''

/** 联系邮箱（about/privacy 页脚） */
export const CONTACT_EMAIL = 'hello@arcticdrives.wiki'

/** 品牌资源路径（public/ 下） */
export const SITE_LOGO_ICON = '/images/site/mark-256.webp'
export const SITE_LOGO_MARK = '/images/site/mark-256.webp'
export const SITE_LOGO_FULL = '/images/site/mark-512.webp'
export const SITE_LOGO_TEXT = '/images/site/logo-text.webp'
export const DEFAULT_OG_IMAGE = '/images/site/og-default.webp'

/** 站点一句话定位（llms.txt / TDK 默认值） */
export const SITE_TAGLINE = 'Practical Arctic Drive guides for hauling, repairs, base vehicles and 1-4 player co-op.'

/** 站点类型语义：wiki | guide | news | tool —— 影响 TDK 后缀与 JSON-LD 措辞 */
export const SITE_KIND = 'guide'

/** 单游戏目录名：data/ 与 content/ 下的游戏目录（如 data/sample-game/ + content/sample-game/posts/）。
 *  建站时改名为游戏 slug（如 elden-ring），并同步重命名那两个目录。 */
export const GAME_SLUG = 'arctic-drive'

/** Google Search Console HTML 标记验证串（GSC→设置→验证，给的那串 content 字母；未配置则不输出标记） */
export const GSC_VERIFICATION = ''

/** 默认 TDK 标题（layout metadata default） */
export const DEFAULT_TITLE = 'Arctic Drive Wiki — Guides, Hauling & Co-op Tips'
