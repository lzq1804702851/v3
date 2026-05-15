<script setup lang="ts">
import { ref } from 'vue'
import SectionButtons from './sections/SectionButtons.vue'
import SectionTabs from './sections/SectionTabs.vue'
import SectionContextMenu from './sections/SectionContextMenu.vue'
import SectionMarquee from './sections/SectionMarquee.vue'
import SectionTimePicker from './sections/SectionTimePicker.vue'
import SectionTable from './sections/SectionTable.vue'
import SectionGantt from './sections/SectionGantt.vue'
import SectionCollapsible from './sections/SectionCollapsible.vue'
import SectionScalable from './sections/SectionScalable.vue'
import SectionIcons from './sections/SectionIcons.vue'
import SectionFonts from './sections/SectionFonts.vue'
import SectionForm from './sections/SectionForm.vue'
import SectionBadge from './sections/SectionBadge.vue'
import SectionTooltip from './sections/SectionTooltip.vue'

const sections = [
  { key: 'buttons', title: '按钮' },
  { key: 'tabs', title: 'Tab栏' },
  { key: 'context-menu', title: '右键菜单' },
  { key: 'marquee', title: '跑马灯' },
  { key: 'time-picker', title: '时间选择器' },
  { key: 'table', title: '表格' },
  { key: 'gantt', title: '甘特图' },
  { key: 'collapsible', title: '可折叠容器' },
  { key: 'scalable', title: '可缩放容器' },
  { key: 'icons', title: '图标库' },
  { key: 'fonts', title: '字体库' },
  { key: 'form', title: '表单' },
  { key: 'badge', title: '悬浮标牌' },
  { key: 'tooltip', title: '提示牌' },
]

const activeSection = ref('buttons')

function scrollTo(key: string) {
  activeSection.value = key
  document.getElementById(key)?.scrollIntoView({ behavior: 'smooth' })
}
</script>

<template>
  <div class="showcase">
    <!-- 顶部导航 -->
    <header class="showcase-header">
      <h1 class="header-title">V3 组件展示</h1>
      <a href="/" class="back-link">返回主系统</a>
    </header>

    <!-- 左侧目录 -->
    <nav class="showcase-nav">
      <button
        v-for="s in sections"
        :key="s.key"
        class="nav-item"
        :class="{ active: activeSection === s.key }"
        @click="scrollTo(s.key)"
      >
        {{ s.title }}
      </button>
    </nav>

    <!-- 右侧内容 -->
    <main class="showcase-main">
      <SectionButtons id="buttons" />
      <SectionTabs id="tabs" />
      <SectionContextMenu id="context-menu" />
      <SectionMarquee id="marquee" />
      <SectionTimePicker id="time-picker" />
      <SectionTable id="table" />
      <SectionGantt id="gantt" />
      <SectionCollapsible id="collapsible" />
      <SectionScalable id="scalable" />
      <SectionIcons id="icons" />
      <SectionFonts id="fonts" />
      <SectionForm id="form" />
      <SectionBadge id="badge" />
      <SectionTooltip id="tooltip" />
    </main>
  </div>
</template>

<style scoped lang="scss">
@use '@/styles/variables' as *;

.showcase {
  display: flex;
  height: 100vh;
  background: $color-bg-base;
  color: $color-text-primary;
  font-size: $font-size-base;
  overflow: hidden;
}

.showcase-header {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 100;
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 48px;
  padding: 0 $spacing-lg;
  background: rgba($color-bg-surface, 0.95);
  border-bottom: 1px solid $color-border-base;
}

.header-title {
  color: $color-accent;
  font-size: $font-size-lg;
  text-shadow: 0 0 6px rgba(0, 212, 255, 0.3);
}

.back-link {
  color: $color-text-tertiary;
  font-size: $font-size-sm;
  &:hover { color: $color-accent; }
}

.showcase-nav {
  position: fixed;
  top: 48px;
  left: 0;
  bottom: 0;
  width: 140px;
  padding: $spacing-sm 0;
  overflow-y: auto;
  background: rgba($color-bg-surface, 0.6);
  border-right: 1px solid $color-border-light;
}

.nav-item {
  display: block;
  width: 100%;
  padding: $spacing-sm $spacing-base;
  color: $color-text-secondary;
  font-size: $font-size-sm;
  text-align: left;
  cursor: pointer;
  border-left: 2px solid transparent;
  transition: all $transition-fast;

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

.showcase-main {
  margin-top: 48px;
  margin-left: 140px;
  flex: 1;
  padding: $spacing-lg $spacing-xl;
  overflow-y: auto;
}
</style>
