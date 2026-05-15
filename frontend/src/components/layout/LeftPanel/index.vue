<script setup lang="ts">
import { useAppStore } from '@/stores/app'
import { storeToRefs } from 'pinia'

const appStore = useAppStore()
const { leftTabs, activeLeftTab, currentLeftItems } = storeToRefs(appStore)

function handleItemClick(item: { key: string; title: string; component: string; mockText: string }) {
  appStore.addRightTab(item)
}

function handleClose(key: string, e: Event) {
  e.stopPropagation()
  appStore.closeLeftTab(key)
}
</script>

<template>
  <aside class="left-panel" :class="{ 'has-tabs': leftTabs.length > 0 }">
    <!-- 左列：标签 -->
    <div class="label-col">
      <div
        v-for="tab in leftTabs"
        :key="tab.key"
        class="left-tab"
        :class="{ active: activeLeftTab === tab.key }"
        @click="appStore.clickLeftTab(tab.key)"
      >
        <span class="tab-title">{{ tab.title }}</span>
        <span class="tab-close" @click="handleClose(tab.key, $event)">x</span>
      </div>
    </div>

    <!-- 右列：选中标签的内容 -->
    <div class="content-col" v-if="activeLeftTab">
      <div class="content-inner">
        <div
          v-for="item in currentLeftItems"
          :key="item.key"
          class="content-item"
          @click="handleItemClick(item)"
        >
          <span class="item-title">{{ item.title }}</span>
          <span class="item-arrow">&gt;</span>
        </div>

        <div v-if="currentLeftItems.length === 0" class="content-empty">
          暂无内容项
        </div>
      </div>
    </div>
  </aside>
</template>

<style scoped lang="scss">
@use '@/styles/variables' as *;

.left-panel {
  position: relative;
  z-index: 5;
  display: flex;
  width: 0;
  overflow: hidden;
  background: rgba($color-bg-surface, 0.8);
  backdrop-filter: blur(6px);
  border-right: 1px solid $color-border-base;
  transition: width $transition-base;

  &.has-tabs {
    width: 280px;
  }
}

.label-col {
  flex-shrink: 0;
  width: 88px;
  display: flex;
  flex-direction: column;
  border-right: 1px solid $color-border-light;
  overflow-y: auto;
}

.left-tab {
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
  border-left: 2px solid transparent;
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
    border-left-color: $color-accent;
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

  .left-tab:hover & { opacity: 0.5; }

  &:hover {
    opacity: 1 !important;
    background: rgba($color-danger, 0.3);
    color: $color-danger;
  }
}

.content-col {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
}

.content-inner {
  flex: 1;
  overflow-y: auto;
  padding: $spacing-xs;
}

.content-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 36px;
  padding: 0 $spacing-sm;
  color: $color-text-secondary;
  font-size: $font-size-sm;
  cursor: pointer;
  border-radius: $border-radius-sm;
  transition: all $transition-fast;

  &:hover {
    color: $color-accent;
    background: $color-bg-hover;
  }
}

.item-arrow {
  color: $color-text-tertiary;
  font-size: $font-size-xs;
}

.content-empty {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 100%;
  color: $color-text-tertiary;
  font-size: $font-size-xs;
}
</style>
