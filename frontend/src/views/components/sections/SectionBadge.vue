<script setup lang="ts">
import { ref } from 'vue'

const selectedTarget = ref<string | null>(null)

const targets = [
  {
    id: 'carrier',
    name: 'CVN-69 艾森豪威尔号',
    type: '航母战斗群',
    position: '25.3°N 51.2°E',
    status: 'active',
    threat: 'high',
    detail: '满载: 5,680人 | F/A-18E/F × 44架 | E-2D × 4架',
  },
  {
    id: 'f35',
    name: 'F-35A Lightning II',
    type: '隐身战斗机',
    position: '24.4°N 54.7°E',
    status: 'standby',
    threat: 'medium',
    detail: '驻地: 阿联酋达夫拉基地 | 24架 | 状态: 待命',
  },
  {
    id: 'missile',
    name: 'Emad 弹道导弹',
    type: '中程弹道导弹',
    position: '32.6°N 51.5°E',
    status: 'alert',
    threat: 'high',
    detail: '射程: 1,700km | 弹头: 750kg | 精度: CEP 500m | 状态: 发射准备',
  },
]

const statusColors: Record<string, string> = {
  active: '#00e676',
  standby: '#40c4ff',
  alert: '#ffc107',
}
</script>

<template>
  <section id="badge" class="section">
    <h2 class="section-title">悬浮标牌 FloatingBadge</h2>
    <p class="section-desc">悬浮信息标牌组件，用于地图目标标注、兵力标识和快速信息预览。</p>

    <div class="demo-block">
      <h3 class="demo-label">目标信息标牌（点击查看详情）</h3>
      <div class="badge-grid">
        <div
          v-for="target in targets"
          :key="target.id"
          class="sc-badge"
          :class="{ 'badge-selected': selectedTarget === target.id }"
          @click="selectedTarget = selectedTarget === target.id ? null : target.id"
        >
          <div class="badge-header">
            <span class="badge-status" :style="{ background: statusColors[target.status] }"></span>
            <span class="badge-name">{{ target.name }}</span>
            <span class="badge-type">{{ target.type }}</span>
          </div>
          <div class="badge-pos">{{ target.position }}</div>
          <Transition name="expand">
            <div v-if="selectedTarget === target.id" class="badge-detail">
              {{ target.detail }}
            </div>
          </Transition>
        </div>
      </div>
    </div>

    <div class="demo-block">
      <h3 class="demo-label">迷你标牌（地图标注风格）</h3>
      <div class="mini-badges">
        <div class="mini-badge friendly">
          <span class="mini-dot"></span>
          <span>美军航母</span>
        </div>
        <div class="mini-badge friendly">
          <span class="mini-dot"></span>
          <span>以军阵地</span>
        </div>
        <div class="mini-badge enemy">
          <span class="mini-dot"></span>
          <span>伊朗基地</span>
        </div>
        <div class="mini-badge enemy">
          <span class="mini-dot"></span>
          <span>胡塞导弹</span>
        </div>
        <div class="mini-badge neutral">
          <span class="mini-dot"></span>
          <span>商船编队</span>
        </div>
        <div class="mini-badge warning">
          <span class="mini-dot"></span>
          <span>禁飞区</span>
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

.badge-grid { display: flex; flex-direction: column; gap: $spacing-sm; }

.sc-badge {
  padding: $spacing-sm $spacing-base;
  background: $color-bg-elevated; border: 1px solid $color-border-light;
  border-radius: $border-radius-base; cursor: pointer;
  transition: all $transition-fast;
  &:hover { border-color: $color-accent; box-shadow: $shadow-glow; }
  &.badge-selected { border-color: $color-accent; background: $color-bg-active; }
}
.badge-header {
  display: flex; align-items: center; gap: $spacing-sm;
}
.badge-status {
  width: 8px; height: 8px; border-radius: 50%; flex-shrink: 0;
  animation: status-blink 2s infinite;
}
.badge-name { color: $color-text-primary; font-size: $font-size-base; font-weight: $font-weight-medium; }
.badge-type {
  margin-left: auto; font-size: $font-size-xs; color: $color-text-tertiary;
  padding: 1px 6px; background: $color-bg-surface; border-radius: $border-radius-base;
}
.badge-pos {
  margin-top: $spacing-xs; font-size: $font-size-xs;
  color: $color-accent; font-family: $font-family-digital;
}
.badge-detail {
  margin-top: $spacing-sm; padding-top: $spacing-sm;
  border-top: 1px solid $color-border-light;
  font-size: $font-size-sm; color: $color-text-secondary; line-height: $line-height-relaxed;
}

.mini-badges { display: flex; flex-wrap: wrap; gap: $spacing-sm; }
.mini-badge {
  display: inline-flex; align-items: center; gap: 4px;
  padding: 2px $spacing-sm; font-size: $font-size-xs;
  border-radius: $border-radius-base; border: 1px solid transparent;
  &.friendly { color: $color-success; background: rgba($color-success, 0.08); border-color: rgba($color-success, 0.2); }
  &.enemy { color: $color-danger; background: rgba($color-danger, 0.08); border-color: rgba($color-danger, 0.2); }
  &.neutral { color: $color-info; background: rgba($color-info, 0.08); border-color: rgba($color-info, 0.2); }
  &.warning { color: $color-warning; background: rgba($color-warning, 0.08); border-color: rgba($color-warning, 0.2); }
}
.mini-dot {
  width: 6px; height: 6px; border-radius: 50%;
  .friendly & { background: $color-success; }
  .enemy & { background: $color-danger; animation: dot-blink 1s infinite; }
  .neutral & { background: $color-info; }
  .warning & { background: $color-warning; }
}

@keyframes status-blink { 0%, 100% { opacity: 1; } 50% { opacity: 0.5; } }
@keyframes dot-blink { 0%, 100% { opacity: 1; } 50% { opacity: 0.3; } }

.expand-enter-active, .expand-leave-active { transition: all $transition-base; overflow: hidden; }
.expand-enter-from, .expand-leave-to { opacity: 0; max-height: 0; }
</style>
