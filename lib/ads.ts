// ── 广告位唯一事实来源（Single Source of Truth）───────────────────────
// 出厂全是 PLACEHOLDER_；建站时填入本站自有广告位 ID。
// 约定（与主题/品牌占位同一哲学）：值仍含 PLACEHOLDER = 未配置，
// 对应组件与脚本一律不渲染（空=关闭）。绝不在代码里硬编码别站的广告 key。
// 检查：node scripts/check-placeholders.mjs 会软提示未填项（⚠️ 不阻塞）。

const configured = (s: string) => s.length > 0 && !s.includes('PLACEHOLDER')

/** Google AdSense 发布商 ID（各站共用同一账号时填同一值，如 ca-pub-XXXX） */
export const ADSENSE_CLIENT = 'PLACEHOLDER_ADSENSE_CLIENT'

/** Google Analytics 4 衡量 ID（每站独立，如 G-XXXXXXXXXX） */
export const GA4_ID = 'PLACEHOLDER_GA4_ID'

/** Adsterra Social Bar 完整脚本 URL */
export const ADSTERRA_SOCIALBAR_SRC = 'https://bauval.org/14/e718229f55ca182c58319f8b5dc13ac1'

/** 正文穿插 Banner 300x250 的 Adsterra key（atOptions key） */
export const ADSTERRA_INARTICLE_KEY = '3456e9b9c14e590b0cef9ef90ee9542d'

/** Native Banner invoke.js 完整 URL（形如 https://<host>/<hex>/invoke.js） */
export const ADSTERRA_NATIVE_SRC = 'https://bauval.org/21/3ada58079010c8047a5f0c88f586f2df'

/** 移动端底部吸顶 320x50 的 Adsterra key */
export const ADSTERRA_STICKY_KEY = 'd52009f446e1e91ae7a04c1116df0db8'

/** 文章标题下方 728x90 leaderboard 的 Adsterra key（Mistfall 8/18 实测位） */
export const ADSTERRA_HEADER_728_KEY = '6b9b051ae847598fd43ed95b142e876a'

/** 侧栏 TOC 160x600 摩天楼的 Adsterra key（Mistfall 8/18 实测位） */
export const ADSTERRA_SIDEBAR_160_KEY = '36c91014c3dcf32e8c95b48d278bc77b'

/** 广告总闸：新站必须 false（埋好不展示）。GSC/Bing 累计点击 ≥50 后由 _fleet/ads_open.py 翻 true；建站会话不得擅自打开。 */
export const ADS_LIVE = true

/** 各广告位是否已配置（组件层唯一判断入口，不要各自另写 includes 逻辑） */
/** 2026-11-20 全站广告实验：只开 SocialBar + NativeBanner，其余全部关闭 */
export const AD_UNITS_ENABLED = {
  socialbar: true,
  native: true,
  inarticle: false,
  sticky: false,
  header728: false,
  sidebar160: false,
  tail468: false,
  sidebar160x300: false,
} as const

/** 广告位是否启用：本实验唯一判断入口 */
export const ADS = {
  adsense: configured(ADSENSE_CLIENT),
  ga4: configured(GA4_ID),
  socialbar: ADS_LIVE && AD_UNITS_ENABLED.socialbar && configured(ADSTERRA_SOCIALBAR_SRC),
  inarticle: ADS_LIVE && AD_UNITS_ENABLED.inarticle && configured(ADSTERRA_INARTICLE_KEY),
  native: ADS_LIVE && AD_UNITS_ENABLED.native && configured(ADSTERRA_NATIVE_SRC),
  sticky: ADS_LIVE && AD_UNITS_ENABLED.sticky && configured(ADSTERRA_STICKY_KEY),
  header728: ADS_LIVE && AD_UNITS_ENABLED.header728 && configured(ADSTERRA_HEADER_728_KEY),
  sidebar160: ADS_LIVE && AD_UNITS_ENABLED.sidebar160 && configured(ADSTERRA_SIDEBAR_160_KEY),
} as const

/** 从 Native invoke.js URL 派生容器 ID（Adsterra 按 container-<hex> 定位；URL 形如 …/<hex>/invoke.js） */
export function nativeContainerId(): string {
  const m = ADSTERRA_NATIVE_SRC.match(/\/([0-9a-f]{32})(?:\/invoke\.js)?$/i)
  return `container-${m ? m[1] : 'unconfigured'}`
}
