<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'

const visible = ref(false)
const pos = ref({ x: 0, y: 0 })
const lastAction = ref('')

const menuItems = [
  { key: 'view', label: '查看详情', icon: '◈' },
  { key: 'edit', label: '编辑标注', icon: '✎' },
  { key: 'track', label: '追踪目标', icon: '◎' },
  { key: 'divider1', label: '', icon: '', divider: true },
  { key: 'lock', label: '锁定区域', icon: '⊘' },
  { key: 'threat', label: '标记威胁', icon: '⚡', danger: true },
  { key: 'divider2', label: '', icon: '', divider: true },
  { key: 'report', label: '生成报告', icon: '▤' },
  { key: 'share', label: '共享态势', icon: '⇄' },
]

function onContextMenu(e: MouseEvent) {
  e.preventDefault()
  pos.value = { x: e.clientX, y: e.clientY }
  visible.value = true
  lastAction.value = ''
}

function handleMenuClick(key: string) {
  const item = menuItems.find(m => m.key === key)
  lastAction.value = `执行: ${item?.label || key}`
  visible.value = false
}

function closeMenu() {
  visible.value = false
}

onMounted(() => document.addEventListener('click', closeMenu))
onUnmounted(() => document.removeEventListener('click', closeMenu))
</script>

<template>
  <section id="context-menu" class="section">
    <h2 class="section-title">右键菜单 ContextMenu</h2>
    <p class="section-desc">自定义右键弹出菜单，支持分割线、图标、危险操作高亮，适用于地图标注和目标操作。</p>

    <div class="demo-block">
      <h3 class="demo-label">在下方区域点击右键触发菜单</h3>
      <div class="context-area" @contextmenu="onContextMenu">
        <div class="context-area-inner">
          <span class="area-icon">⊕</span>
          <span>右键点击此区域 — 模拟地图目标操作菜单</span>
        </div>
      </div>

      <div v-if="lastAction" class="action-log">{{ lastAction }}</div>

      <Teleport to="body">
        <div
          v-if="visible"
          class="sc-context-menu"
          :style="{ left: pos.x + 'px', top: pos.y + 'px' }"
          @click.stop
        >
          <div
            v-for="item in menuItems"
            :key="item.key"
            :class="{
              'menu-divider': item.divider,
              'menu-item': !item.divider,
              'menu-item--danger': item.danger
            }"
            @click="!item.divider && handleMenuClick(item.key)"
          >
            <template v-if="!item.divider">
              <span class="menu-icon">{{ item.icon }}</span>
              <span>{{ item.label }}</span>
            </template>
          </div>
        </div>
      </Teleport>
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

.context-area {
  height: 120px; border: 1px dashed $color-border-base; border-radius: $border-radius-base;
  display: flex; align-items: center; justify-content: center; cursor: context-menu;
  background: rgba($color-accent, 0.03);
  &:hover { border-color: $color-accent; }
}
.context-area-inner {
  display: flex; flex-direction: column; align-items: center; gap: $spacing-xs;
  color: $color-text-tertiary; font-size: $font-size-sm;
}
.area-icon { font-size: 24px; color: $color-accent; }
.action-log {
  margin-top: $spacing-sm; padding: $spacing-xs $spacing-sm; font-size: $font-size-xs;
  color: $color-accent; background: $color-bg-active; border-radius: $border-radius-base;
}

.sc-context-menu {
  position: fixed; z-index: $z-index-popover; min-width: 160px;
  background: $color-bg-overlay; border: 1px solid $color-border-base;
  border-radius: $border-radius-md; box-shadow: $shadow-lg; padding: $spacing-xs 0;
}
.menu-item {
  display: flex; align-items: center; gap: $spacing-sm;
  padding: $spacing-xs $spacing-base; color: $color-text-primary;
  font-size: $font-size-sm; cursor: pointer; transition: all $transition-fast;
  &:hover { background: $color-bg-hover; color: $color-accent; }
  &--danger { color: $color-danger; &:hover { background: rgba($color-danger, 0.1); } }
}
.menu-icon { width: 16px; text-align: center; }
.menu-divider { height: 1px; background: $color-border-light; margin: $spacing-xs 0; }
</style>
