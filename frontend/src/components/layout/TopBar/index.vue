<script setup lang="ts">
import { useAppStore } from '@/stores/app'
import { storeToRefs } from 'pinia'

const appStore = useAppStore()
const { topNavLeft, topNavRight, leftTabs } = storeToRefs(appStore)
</script>

<template>
  <header class="topbar">
    <!-- 左侧4个按钮 -->
    <nav class="topbar-left">
      <button
        v-for="nav in topNavLeft"
        :key="nav.key"
        class="topbar-btn"
        :class="{ active: leftTabs.some(t => t.key === nav.key) }"
        @click="appStore.clickTopNav(nav.key)"
      >
        {{ nav.title }}
      </button>
    </nav>

    <!-- 中间系统名 -->
    <div class="topbar-center">兵棋推演系统</div>

    <!-- 右侧4个按钮 -->
    <nav class="topbar-right">
      <button
        v-for="nav in topNavRight"
        :key="nav.key"
        class="topbar-btn"
        :class="{ active: leftTabs.some(t => t.key === nav.key) }"
        @click="appStore.clickTopNav(nav.key)"
      >
        {{ nav.title }}
      </button>
    </nav>

    <!-- 控制台按钮 -->
    <button class="topbar-console" @click="appStore.toggleFloating">控制台</button>
  </header>
</template>

<style scoped lang="scss">
@use '@/styles/variables' as *;

.topbar {
  position: relative;
  z-index: 10;
  display: flex;
  align-items: center;
  height: $topbar-height;
  padding: 0 $spacing-sm;
  background: rgba($color-bg-surface, 0.85);
  backdrop-filter: blur(8px);
  border-bottom: 1px solid $color-border-base;
}

.topbar-left,
.topbar-right {
  display: flex;
  gap: 2px;
  flex: 1;
}

.topbar-right {
  justify-content: flex-start;
}

.topbar-center {
  flex-shrink: 0;
  padding: 0 $spacing-xl;
  color: $color-accent;
  font-size: $font-size-xl;
  font-weight: $font-weight-bold;
  text-shadow: 0 0 8px rgba(0, 212, 255, 0.4);
  white-space: nowrap;
}

.topbar-btn {
  height: 32px;
  padding: 0 $spacing-md;
  color: $color-text-secondary;
  font-size: $font-size-sm;
  border: 1px solid transparent;
  border-radius: $border-radius-sm;
  cursor: pointer;
  transition: all $transition-fast;
  white-space: nowrap;

  &:hover {
    color: $color-text-primary;
    background: $color-bg-hover;
    border-color: $color-border-base;
  }

  &.active {
    color: $color-accent;
    background: $color-bg-active;
    border-color: $color-accent;
    box-shadow: $shadow-glow;
  }
}

.topbar-console {
  flex-shrink: 0;
  height: 28px;
  margin-left: $spacing-sm;
  padding: 0 $spacing-sm;
  color: $color-text-tertiary;
  font-size: $font-size-xs;
  border: 1px solid $color-border-light;
  border-radius: $border-radius-sm;
  transition: all $transition-fast;

  &:hover {
    color: $color-accent;
    border-color: $color-accent;
  }
}
</style>
