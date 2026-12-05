export const THEME = {
  // ── 品牌身份 ──
  brandName: 'Arctic Drive Wiki',
  brandTagline: 'Practical guides for the co-op snow truck survival sim.',
  brandIcon: '/images/site/mark-256.webp',

  // ── 底色体系（深色站：从黑到浅的 6 级表面色）──
  colorBg: '#06111f',
  colorSurface: '#0b1a2b',
  colorSurfaceAlt: '#102338',
  colorSurfaceHover: '#16304a',
  colorLine: '#1b3550',
  colorLineActive: '#2f5d80',

  // ── 文字灰阶 ──
  textMuted: '#a9c1d6',
  textSubtle: '#7f9bb3',
  textDim: '#4f6d86',

  // ── 双强调色（品牌个性所在，重点个性化项）──
  accent: '#7dd3fc',
  accentHover: '#bae6fd',
  accentDeep: '#0b6e99',
  accent2: '#f97316',
  accent2Soft: 'rgba(249, 115, 22, 0.14)',
  accent2Border: 'rgba(249, 115, 22, 0.42)',

  // ── 形状 ──
  radiusCard: '0.9rem',
  radiusItem: '0.45rem',

  // ── 深海滚动背景（DepthBackground 组件消费）──
  depthBottom: '#020a12',
  depthGlow: '#7dd3fc',

  // ── 主题图标 ──
  heroImage: '/images/arctic-drive/hero-turbines.webp',
} as const
