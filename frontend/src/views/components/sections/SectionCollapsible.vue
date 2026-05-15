<script setup lang="ts">
import { ref } from 'vue'

const openKeys = ref(new Set(['situation', 'force-us']))

const collapsibleItems = [
  { key: 'situation', title: '综合态势概要' },
  { key: 'force-us', title: '美军兵力部署' },
  { key: 'force-iran', title: '伊朗兵力部署' },
  { key: 'operation', title: '当前作战方案' },
]

function toggle(key: string) {
  if (openKeys.value.has(key)) openKeys.value.delete(key)
  else openKeys.value.add(key)
}
</script>

<template>
  <section id="collapsible" class="section">
    <h2 class="section-title">可折叠容器 Collapsible</h2>
    <p class="section-desc">可展开/折叠的内容面板，支持手风琴模式和默认展开项。</p>

    <div class="demo-block">
      <h3 class="demo-label">手风琴模式（多选展开）</h3>
      <div class="sc-accordion">
        <div v-for="item in collapsibleItems" :key="item.key" class="accordion-item">
          <div class="accordion-header" @click="toggle(item.key)">
            <span class="accordion-arrow" :class="{ open: openKeys.has(item.key) }">&#9656;</span>
            <span class="accordion-title">{{ item.title }}</span>
            <span class="accordion-badge">{{ openKeys.has(item.key) ? '已展开' : '已折叠' }}</span>
          </div>
          <Transition name="slide">
            <div v-if="openKeys.has(item.key)" class="accordion-body">
              <template v-if="item.key === 'situation'">
                当前中东战区态势总览：以军持续加沙地面行动，美军航母战斗群部署波斯湾，伊朗革命卫队在霍尔木兹海峡增兵。冲突等级: 高。
              </template>
              <template v-else-if="item.key === 'force-us'">
                艾森豪威尔号航母战斗群(波斯湾) | F-35A中队(阿联酋) | 爱国者防空连(以色列) | 特种作战群(约旦)
              </template>
              <template v-else-if="item.key === 'force-iran'">
                革命卫队圣城旅 | 弹道导弹部队(中程/短程) | 无人机部队(沙赫德-136) | 海军快艇群(霍尔木兹)
              </template>
              <template v-else-if="item.key === 'operation'">
                代号"铁剑"行动 | 目标: 清除哈马斯军事能力 | 第162装甲师主攻拉法 | 阶段: 地面清剿第三阶段
              </template>
            </div>
          </Transition>
        </div>
      </div>
    </div>

    <div class="demo-block">
      <h3 class="demo-label">带边框高亮的折叠面板</h3>
      <div class="sc-accordion sc-accordion--bordered">
        <div class="accordion-item" :class="{ 'item-active': openKeys.has('situation') }">
          <div class="accordion-header" @click="toggle('situation')">
            <span class="status-indicator active"></span>
            <span class="accordion-title">实时态势面板</span>
          </div>
          <Transition name="slide">
            <div v-if="openKeys.has('situation')" class="accordion-body">
              实时更新中 — 14:32 以军第162师在拉法推进 | 14:18 胡塞武装发射反舰导弹
            </div>
          </Transition>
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

.accordion-item {
  border: 1px solid $color-border-light; border-radius: $border-radius-base; overflow: hidden;
  & + & { margin-top: $spacing-xs; }
  &.item-active { border-color: $color-accent; }
}
.accordion-header {
  display: flex; align-items: center; gap: $spacing-sm;
  padding: $spacing-sm $spacing-base; background: $color-bg-elevated;
  cursor: pointer; transition: background $transition-fast;
  &:hover { background: $color-bg-hover; }
}
.accordion-arrow {
  color: $color-text-tertiary; transition: transform $transition-fast;
  &.open { transform: rotate(90deg); }
}
.accordion-title { color: $color-text-primary; font-size: $font-size-base; flex: 1; }
.accordion-badge {
  font-size: $font-size-xs; color: $color-text-tertiary;
  padding: 1px $spacing-xs; background: $color-bg-surface;
  border-radius: $border-radius-base;
}
.accordion-body {
  padding: $spacing-base; background: $color-bg-surface;
  border-top: 1px solid $color-border-light;
  color: $color-text-secondary; font-size: $font-size-sm; line-height: $line-height-relaxed;
}

.status-indicator {
  width: 8px; height: 8px; border-radius: 50%; background: $color-text-tertiary;
  &.active { background: $color-success; animation: pulse 2s infinite; }
}

.slide-enter-active, .slide-leave-active {
  transition: all $transition-base; overflow: hidden;
}
.slide-enter-from, .slide-leave-to {
  opacity: 0; max-height: 0; padding-top: 0; padding-bottom: 0;
}

@keyframes pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.4; }
}
</style>
