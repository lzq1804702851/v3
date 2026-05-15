<script setup lang="ts">
import { ref, computed } from 'vue'

const selectedDate = ref('')
const selectedTime = ref('')
const dateRange = ref({ start: '', end: '' })
const quickRange = ref('today')

const quickRanges = [
  { key: 'today', label: '今日' },
  { key: '24h', label: '近24小时' },
  { key: '7d', label: '近7天' },
  { key: '30d', label: '近30天' },
  { key: 'custom', label: '自定义' },
]

const warEvents = [
  { date: '2024-10-07', event: '哈马斯突袭以色列' },
  { date: '2024-10-08', event: '以色列宣战' },
  { date: '2024-04-13', event: '伊朗直接打击以色列' },
  { date: '2024-01-28', event: '约旦美军基地遇袭' },
  { date: '2023-11-19', event: '胡塞武装开始袭击红海商船' },
]

const now = new Date()
const currentTime = computed(() => {
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}:${String(now.getSeconds()).padStart(2, '0')} UTC+8`
})
</script>

<template>
  <section id="time-picker" class="section">
    <h2 class="section-title">时间选择器 TimePicker</h2>
    <p class="section-desc">用于选择推演时间范围、情报时间窗口和事件时间定位。</p>

    <div class="demo-block">
      <h3 class="demo-label">系统时间</h3>
      <div class="time-display">{{ currentTime }}</div>
    </div>

    <div class="demo-block">
      <h3 class="demo-label">日期选择</h3>
      <div class="picker-row">
        <div class="picker-field">
          <label>选择日期</label>
          <input v-model="selectedDate" type="date" class="sc-input" />
        </div>
        <div class="picker-field">
          <label>选择时间</label>
          <input v-model="selectedTime" type="time" class="sc-input" step="1" />
        </div>
      </div>
    </div>

    <div class="demo-block">
      <h3 class="demo-label">时间范围选择</h3>
      <div class="quick-range">
        <button
          v-for="r in quickRanges"
          :key="r.key"
          class="range-btn"
          :class="{ active: quickRange === r.key }"
          @click="quickRange = r.key"
        >
          {{ r.label }}
        </button>
      </div>
      <div class="picker-row">
        <div class="picker-field">
          <label>开始时间</label>
          <input v-model="dateRange.start" type="datetime-local" class="sc-input" />
        </div>
        <div class="picker-field">
          <label>结束时间</label>
          <input v-model="dateRange.end" type="datetime-local" class="sc-input" />
        </div>
      </div>
    </div>

    <div class="demo-block">
      <h3 class="demo-label">关键事件时间轴</h3>
      <div class="event-timeline">
        <div v-for="evt in warEvents" :key="evt.date" class="event-item">
          <span class="event-date">{{ evt.date }}</span>
          <span class="event-connector">──</span>
          <span class="event-name">{{ evt.event }}</span>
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

.time-display {
  font-family: $font-family-digital; color: $color-accent;
  font-size: $font-size-lg; padding: $spacing-sm $spacing-base;
  background: $color-bg-elevated; border: 1px solid $color-border-base;
  border-radius: $border-radius-base; text-align: center;
}

.picker-row { display: flex; gap: $spacing-base; flex-wrap: wrap; }
.picker-field {
  flex: 1; min-width: 200px;
  label { display: block; color: $color-text-tertiary; font-size: $font-size-xs; margin-bottom: $spacing-xs; }
}

.sc-input {
  width: 100%; height: 36px; padding: 0 $spacing-sm;
  background: $color-bg-elevated; border: 1px solid $color-border-base;
  border-radius: $border-radius-base; color: $color-text-primary;
  font-family: $font-family-digital; font-size: $font-size-sm;
  &:focus { outline: none; border-color: $color-accent; box-shadow: $shadow-glow; }
  &::-webkit-calendar-picker-indicator { filter: invert(0.7); }
}

.quick-range {
  display: flex; gap: $spacing-xs; margin-bottom: $spacing-sm;
}
.range-btn {
  padding: $spacing-xs $spacing-sm; font-size: $font-size-xs;
  background: $color-bg-elevated; border: 1px solid $color-border-light;
  border-radius: $border-radius-base; color: $color-text-secondary; cursor: pointer;
  transition: all $transition-fast;
  &:hover { border-color: $color-accent; color: $color-text-primary; }
  &.active {
    background: $color-bg-active; border-color: $color-accent;
    color: $color-accent;
  }
}

.event-timeline {
  padding: $spacing-sm 0;
}
.event-item {
  display: flex; align-items: center; gap: $spacing-sm;
  padding: $spacing-xs 0; font-size: $font-size-sm;
}
.event-date {
  color: $color-accent; font-family: $font-family-digital;
  min-width: 90px;
}
.event-connector { color: $color-border-base; }
.event-name { color: $color-text-primary; }
</style>
