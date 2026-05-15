<script setup lang="ts">
const iconCategories = [
  {
    name: '军事行动',
    icons: [
      { symbol: '⊕', label: '目标' },
      { symbol: '⊘', label: '锁定' },
      { symbol: '◎', label: '追踪' },
      { symbol: '⚡', label: '威胁' },
      { symbol: '🛡', label: '防御' },
      { symbol: '⚔', label: '攻击' },
      { symbol: '◈', label: '详情' },
      { symbol: '✎', label: '标注' },
    ],
  },
  {
    name: '状态指示',
    icons: [
      { symbol: '●', label: '在线', color: '#00e676' },
      { symbol: '●', label: '警戒', color: '#ffc107' },
      { symbol: '●', label: '危险', color: '#ff5252' },
      { symbol: '●', label: '离线', color: '#5a6f84' },
      { symbol: '▲', label: '上升' },
      { symbol: '▼', label: '下降' },
      { symbol: '◆', label: '关键' },
      { symbol: '○', label: '待定' },
    ],
  },
  {
    name: '功能操作',
    icons: [
      { symbol: '⌕', label: '搜索' },
      { symbol: '☰', label: '菜单' },
      { symbol: '▤', label: '报告' },
      { symbol: '⇄', label: '共享' },
      { symbol: '↗', label: '导出' },
      { symbol: '⚙', label: '设置' },
      { symbol: '✕', label: '关闭' },
      { symbol: '☰', label: '列表' },
    ],
  },
  {
    name: '情报标记',
    icons: [
      { symbol: '◉', label: '核心目标' },
      { symbol: '☆', label: '关注点' },
      { symbol: '△', label: '预警区' },
      { symbol: '▢', label: '监控区' },
      { symbol: '⬡', label: '责任区' },
      { symbol: '⊙', label: '雷达扫描' },
      { symbol: '⊕', label: '集结点' },
      { symbol: '⊗', label: '禁飞区' },
    ],
  },
]

const unicodeBlocks = [
  { name: '箭头', range: '→ ← ↑ ↓ ↔ ↕ ⇐ ⇒ ⇑ ⇓', desc: '方向和导航' },
  { name: '几何形状', range: '■ □ ▪ ▫ ▬ ▲ △ ▼ ▽ ◆ ◇ ○ ● ◎', desc: '状态和标记' },
  { name: '数学符号', range: '≈ ≠ ≤ ≥ ± × ÷ ∑ ∞ √ ∫', desc: '数据计算' },
  { name: '特殊符号', range: '★ ☆ ☀ ☁ ☂ ⚡ ♠ ♥ ♦ ♣ ✦ ✧', desc: '标记和强调' },
]
</script>

<template>
  <section id="icons" class="section">
    <h2 class="section-title">图标库 Icons</h2>
    <p class="section-desc">项目使用的图标和符号集合，基于 Unicode 符号 + Iconify 图标库。</p>

    <div v-for="cat in iconCategories" :key="cat.name" class="demo-block">
      <h3 class="demo-label">{{ cat.name }}</h3>
      <div class="icon-grid">
        <div v-for="icon in cat.icons" :key="icon.label" class="icon-item">
          <span class="icon-symbol" :style="icon.color ? { color: icon.color } : {}">{{ icon.symbol }}</span>
          <span class="icon-label">{{ icon.label }}</span>
        </div>
      </div>
    </div>

    <div class="demo-block">
      <h3 class="demo-label">Unicode 符号参考</h3>
      <div class="unicode-ref">
        <div v-for="block in unicodeBlocks" :key="block.name" class="unicode-block">
          <div class="block-name">{{ block.name }} <span class="block-desc">{{ block.desc }}</span></div>
          <div class="block-chars">{{ block.range }}</div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped lang="scss">
@use '@/styles/variables' as *;

.section { margin-bottom: $spacing-2xl; }
.section-title {
  color: $color-accent; font-size: $font-size-xl;
  margin-bottom: $spacing-xs; padding-bottom: $spacing-sm;
  border-bottom: 1px solid $color-border-base;
}
.section-desc { color: $color-text-secondary; font-size: $font-size-sm; margin-bottom: $spacing-lg; }
.demo-block {
  margin-bottom: $spacing-lg; padding: $spacing-base;
  background: $color-bg-surface; border: 1px solid $color-border-light; border-radius: $border-radius-md;
}
.demo-label { color: $color-text-secondary; font-size: $font-size-sm; margin-bottom: $spacing-sm; }

.icon-grid {
  display: grid; grid-template-columns: repeat(auto-fill, minmax(80px, 1fr)); gap: $spacing-sm;
}
.icon-item {
  display: flex; flex-direction: column; align-items: center; gap: $spacing-xs;
  padding: $spacing-sm; background: $color-bg-elevated;
  border: 1px solid $color-border-light; border-radius: $border-radius-base;
  transition: all $transition-fast;
  &:hover { border-color: $color-accent; background: $color-bg-hover; }
}
.icon-symbol { font-size: 20px; color: $color-accent; }
.icon-label { font-size: 10px; color: $color-text-tertiary; }

.unicode-ref { display: flex; flex-direction: column; gap: $spacing-sm; }
.unicode-block {
  padding: $spacing-sm; background: $color-bg-elevated;
  border-radius: $border-radius-base;
}
.block-name {
  font-size: $font-size-sm; color: $color-text-secondary; margin-bottom: 4px;
}
.block-desc { font-size: $font-size-xs; color: $color-text-tertiary; }
.block-chars {
  font-size: $font-size-md; color: $color-text-primary; letter-spacing: 4px;
  font-family: 'Segoe UI Symbol', 'Apple Symbols', sans-serif;
}
</style>
