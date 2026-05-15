<script setup lang="ts">
import { ref } from 'vue'

const tooltipVisible = ref<string | null>(null)
const tooltipPos = ref({ x: 0, y: 0 })

const tips = [
  {
    id: 'threat',
    label: '威胁等级',
    text: '综合评估目标攻击能力、距离和意图，分为高/中/低三个等级。',
    trigger: 'hover',
  },
  {
    id: 'intercept',
    label: '拦截概率',
    text: '基于箭-3 + 大卫弹弓 + 铁穹三层拦截体系，综合拦截率约 88-95%。',
    trigger: 'hover',
  },
  {
    id: 'range',
    label: '导弹射程',
    text: '伊朗 Emad: 1,700km | Shahab-3: 2,100km | Kheibar: 2,000km。覆盖以色列全境。',
    trigger: 'click',
  },
  {
    id: 'casualty',
    label: '伤亡预估',
    text: '剧本A: 1000枚齐射，预估突防率8-12%，预计中等伤亡。取决于预警时间和防空效率。',
    trigger: 'click',
  },
]

function showTip(id: string, e: MouseEvent) {
  const rect = (e.target as HTMLElement).getBoundingClientRect()
  tooltipPos.value = { x: rect.left, y: rect.bottom + 8 }
  tooltipVisible.value = id
}

function hideTip() {
  if (tooltipVisible.value) {
    const tip = tips.find(t => t.id === tooltipVisible.value)
    if (tip?.trigger === 'hover') tooltipVisible.value = null
  }
}

function toggleTip(id: string, e: MouseEvent) {
  if (tooltipVisible.value === id) {
    tooltipVisible.value = null
  } else {
    showTip(id, e)
  }
}
</script>

<template>
  <section id="tooltip" class="section">
    <h2 class="section-title">提示牌 Tooltip</h2>
    <p class="section-desc">信息提示组件，支持悬浮触发和点击触发，用于显示详细说明和参数解释。</p>

    <div class="demo-block">
      <h3 class="demo-label">悬浮提示（鼠标悬停触发）</h3>
      <div class="tip-row">
        <template v-for="tip in tips.filter(t => t.trigger === 'hover')" :key="tip.id">
          <span
            class="tip-trigger"
            @mouseenter="showTip(tip.id, $event)"
            @mouseleave="hideTip"
          >
            [?] {{ tip.label }}
          </span>
        </template>
      </div>
    </div>

    <div class="demo-block">
      <h3 class="demo-label">点击提示（点击触发，再次点击关闭）</h3>
      <div class="tip-row">
        <template v-for="tip in tips.filter(t => t.trigger === 'click')" :key="tip.id">
          <span
            class="tip-trigger tip-clickable"
            @click="toggleTip(tip.id, $event)"
          >
            ⓘ {{ tip.label }}
          </span>
        </template>
      </div>
    </div>

    <div class="demo-block">
      <h3 class="demo-label">内联提示（始终可见）</h3>
      <div class="inline-tips">
        <div class="inline-tip">
          <span class="inline-icon">⚠</span>
          <span>当前威胁等级: <strong style="color: #ff5252">高</strong> — 伊朗弹道导弹部队进入战备状态</span>
        </div>
        <div class="inline-tip info">
          <span class="inline-icon">ℹ</span>
          <span>推演引擎运行正常 | 数据库延迟: 12ms | 在线用户: 8</span>
        </div>
        <div class="inline-tip success">
          <span class="inline-icon">✓</span>
          <span>拦截系统就绪: 箭-3 | 大卫弹弓 | 铁穹 | 萨德</span>
        </div>
      </div>
    </div>

    <Teleport to="body">
      <div
        v-if="tooltipVisible"
        class="sc-tooltip"
        :style="{ left: tooltipPos.x + 'px', top: tooltipPos.y + 'px' }"
        @click.stop
      >
        <div class="tooltip-arrow"></div>
        <div class="tooltip-content">
          {{ tips.find(t => t.id === tooltipVisible)?.text }}
        </div>
      </div>
    </Teleport>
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

.tip-row { display: flex; flex-wrap: wrap; gap: $spacing-sm; }

.tip-trigger {
  display: inline-flex; align-items: center; gap: 4px;
  padding: $spacing-xs $spacing-sm; font-size: $font-size-sm;
  color: $color-text-secondary; background: $color-bg-elevated;
  border: 1px solid $color-border-light; border-radius: $border-radius-base;
  cursor: help; transition: all $transition-fast;
  &:hover { color: $color-accent; border-color: $color-accent; }
}

.tip-clickable { cursor: pointer; user-select: none; }

.inline-tips { display: flex; flex-direction: column; gap: $spacing-sm; }
.inline-tip {
  display: flex; align-items: flex-start; gap: $spacing-sm;
  padding: $spacing-sm $spacing-base; font-size: $font-size-sm;
  color: $color-warning; background: rgba($color-warning, 0.08);
  border: 1px solid rgba($color-warning, 0.2); border-radius: $border-radius-base;
  line-height: $line-height-relaxed;

  &.info { color: $color-info; background: rgba($color-info, 0.08); border-color: rgba($color-info, 0.2); }
  &.success { color: $color-success; background: rgba($color-success, 0.08); border-color: rgba($color-success, 0.2); }
}
.inline-icon { flex-shrink: 0; font-size: $font-size-md; }
</style>
