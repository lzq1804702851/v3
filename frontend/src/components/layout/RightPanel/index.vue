<script setup lang="ts">
import { useAppStore } from '@/stores/app'
import { storeToRefs } from 'pinia'

const appStore = useAppStore()
const { rightTabs, activeRightTab, currentRightTab } = storeToRefs(appStore)

function handleClose(key: string, e: Event) {
  e.stopPropagation()
  appStore.closeRightTab(key)
}
</script>

<template>
  <aside class="right-panel" :class="{ 'has-tabs': rightTabs.length > 0 }">
    <!-- 左列：内容区 -->
    <div class="content-col">
      <div v-if="currentRightTab" class="content-inner">
        <h3 class="content-title">{{ currentRightTab.title }}</h3>
        <p class="content-text">{{ (currentRightTab.data as any)?.mockText }}</p>
        <div class="content-meta">
          组件: {{ currentRightTab.component }}
        </div>
      </div>
      <div v-else class="content-empty">
        <p>从左侧面板点击具体内容项<br/>在此处打开</p>
      </div>
    </div>

    <!-- 右列：标签 -->
    <div class="label-col">
      <div
        v-for="tab in rightTabs"
        :key="tab.key"
        class="right-tab"
        :class="{ active: activeRightTab === tab.key }"
        @click="appStore.clickRightTab(tab.key)"
      >
        <span class="tab-title">{{ tab.title }}</span>
        <span class="tab-close" @click="handleClose(tab.key, $event)">x</span>
      </div>
    </div>
  </aside>
</template>

<style scoped lang="scss">
@use '@/styles/variables' as *;

.right-panel {
  position: relative;
  z-index: 5;
  display: flex;
  width: 0;
  overflow: hidden;
  background: rgba($color-bg-surface, 0.8);
  backdrop-filter: blur(6px);
  border-left: 1px solid $color-border-base;
  transition: width $transition-base;

  &.has-tabs {
    width: 360px;
  }
}

.content-col {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  overflow: auto;
}

.content-inner {
  flex: 1;
  padding: $spacing-base;
}

.content-title {
  color: $color-accent;
  font-size: $font-size-md;
  margin-bottom: $spacing-sm;
}

.content-text {
  color: $color-text-primary;
  font-size: $font-size-base;
  line-height: $line-height-relaxed;
  margin-bottom: $spacing-base;
}

.content-meta {
  padding-top: $spacing-sm;
  border-top: 1px solid $color-border-light;
  color: $color-text-tertiary;
  font-size: $font-size-xs;
}

.content-empty {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 100%;
  color: $color-text-tertiary;
  font-size: $font-size-sm;
  text-align: center;
  padding: $spacing-base;
}

.label-col {
  flex-shrink: 0;
  width: 88px;
  display: flex;
  flex-direction: column;
  border-left: 1px solid $color-border-light;
  overflow-y: auto;
}

.right-tab {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  width: 100%;
  min-height: 44px;
  padding: $spacing-xs;
  color: $color-text-secondary;
  font-size: $font-size-xs;
  text-align: center;
  cursor: pointer;
  transition: all $transition-fast;
  border-right: 2px solid transparent;
  border-bottom: 1px solid $color-border-light;
  line-height: 1.3;
  word-break: break-all;
  position: relative;

  &:hover {
    color: $color-text-primary;
    background: $color-bg-hover;
  }

  &.active {
    color: $color-accent;
    background: $color-bg-active;
    border-right-color: $color-accent;
  }
}

.tab-close {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 14px;
  height: 14px;
  margin-top: 2px;
  border-radius: $border-radius-round;
  font-size: 9px;
  opacity: 0;
  transition: all $transition-fast;

  .right-tab:hover & { opacity: 0.5; }

  &:hover {
    opacity: 1 !important;
    background: rgba($color-danger, 0.3);
    color: $color-danger;
  }
}
</style>
