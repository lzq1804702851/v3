<script setup lang="ts">
import { ref } from 'vue'

interface GanttTask {
  id: string
  name: string
  start: number
  duration: number
  color: string
  phase: string
}

const timeMarks = ['T+0h', 'T+6h', 'T+12h', 'T+18h', 'T+24h', 'T+30h', 'T+36h', 'T+42h', 'T+48h']

const phases = ref([
  {
    name: '第一阶段: 打击',
    tasks: [
      { id: '1', name: '伊朗弹道导弹齐射', start: 0, duration: 3, color: '#ff5252', phase: '打击' },
      { id: '2', name: '无人机蜂群发射', start: 1, duration: 5, color: '#ff8a80', phase: '打击' },
      { id: '3', name: '巡航导弹发射', start: 2, duration: 4, color: '#ff5252', phase: '打击' },
    ],
  },
  {
    name: '第二阶段: 拦截',
    tasks: [
      { id: '4', name: '箭-3高空拦截', start: 3, duration: 2, color: '#00e676', phase: '拦截' },
      { id: '5', name: '大卫弹弓中程拦截', start: 4, duration: 3, color: '#69f0ae', phase: '拦截' },
      { id: '6', name: '铁穹短程拦截', start: 5, duration: 4, color: '#00e676', phase: '拦截' },
      { id: '7', name: '美军驱逐舰海基拦截', start: 3, duration: 3, color: '#40c4ff', phase: '拦截' },
    ],
  },
  {
    name: '第三阶段: 反击',
    tasks: [
      { id: '8', name: '以军F-35I出动', start: 8, duration: 6, color: '#ffc107', phase: '反击' },
      { id: '9', name: '美军B-2轰炸机编队', start: 12, duration: 8, color: '#ffd54f', phase: '反击' },
      { id: '10', name: '网络战攻击启动', start: 6, duration: 12, color: '#7c4dff', phase: '反击' },
    ],
  },
  {
    name: '第四阶段: 评估',
    tasks: [
      { id: '11', name: '战损评估(BDA)', start: 24, duration: 6, color: '#40c4ff', phase: '评估' },
      { id: '12', name: '后续行动决策', start: 30, duration: 4, color: '#40c4ff', phase: '评估' },
    ],
  },
])

const totalHours = 48
const barWidth = (duration: number) => `${(duration / totalHours) * 100}%`
const barLeft = (start: number) => `${(start / totalHours) * 100}%`
</script>

<template>
  <section id="gantt" class="section">
    <h2 class="section-title">甘特图 Gantt Chart</h2>
    <p class="section-desc">作战行动时序甘特图，展示推演剧本中各阶段作战行动的时间安排。</p>

    <div class="demo-block">
      <h3 class="demo-label">剧本A: 全面升级 — 48小时推演时序</h3>
      <div class="gantt-container">
        <div class="gantt-header">
          <div class="gantt-label-header">作战阶段</div>
          <div class="gantt-timeline">
            <div v-for="mark in timeMarks" :key="mark" class="time-mark">{{ mark }}</div>
          </div>
        </div>

        <div v-for="phase in phases" :key="phase.name" class="gantt-phase">
          <div class="phase-label">{{ phase.name }}</div>
          <div class="phase-tasks">
            <div v-for="task in phase.tasks" :key="task.id" class="gantt-task">
              <div class="task-label">{{ task.name }}</div>
              <div class="task-bar-area">
                <div
                  class="task-bar"
                  :style="{
                    left: barLeft(task.start),
                    width: barWidth(task.duration),
                    background: task.color,
                  }"
                >
                  <span class="bar-text">{{ task.duration }}h</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="gantt-legend">
        <span class="legend-item"><span class="legend-dot" style="background:#ff5252"></span>打击</span>
        <span class="legend-item"><span class="legend-dot" style="background:#00e676"></span>拦截</span>
        <span class="legend-item"><span class="legend-dot" style="background:#ffc107"></span>反击</span>
        <span class="legend-item"><span class="legend-dot" style="background:#7c4dff"></span>网络战</span>
        <span class="legend-item"><span class="legend-dot" style="background:#40c4ff"></span>评估/决策</span>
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

.gantt-container {
  background: $color-bg-elevated; border: 1px solid $color-border-light;
  border-radius: $border-radius-base; overflow: hidden;
}
.gantt-header {
  display: flex; border-bottom: 1px solid $color-border-base;
}
.gantt-label-header {
  width: 160px; padding: $spacing-sm; font-size: $font-size-xs;
  color: $color-text-tertiary; flex-shrink: 0; border-right: 1px solid $color-border-light;
}
.gantt-timeline {
  flex: 1; display: flex; padding: $spacing-sm;
}
.time-mark {
  flex: 1; text-align: center; font-size: 10px;
  color: $color-text-tertiary; font-family: $font-family-digital;
}

.gantt-phase {
  display: flex; border-bottom: 1px solid $color-border-light;
  &:last-child { border-bottom: none; }
}
.phase-label {
  width: 160px; padding: $spacing-sm; font-size: $font-size-xs;
  color: $color-text-secondary; flex-shrink: 0; border-right: 1px solid $color-border-light;
  display: flex; align-items: center;
}
.phase-tasks { flex: 1; }
.gantt-task {
  display: flex; align-items: center; height: 32px;
  border-bottom: 1px solid rgba($color-border-light, 0.3);
  &:last-child { border-bottom: none; }
}
.task-label {
  width: 160px; padding: 0 $spacing-sm; font-size: $font-size-xs;
  color: $color-text-primary; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
}
.task-bar-area {
  flex: 1; position: relative; height: 100%; padding: 4px 0;
}
.task-bar {
  position: absolute; height: 20px; border-radius: 3px;
  display: flex; align-items: center; justify-content: center;
  opacity: 0.85; transition: opacity $transition-fast;
  &:hover { opacity: 1; }
}
.bar-text {
  font-size: 10px; color: rgba(0, 0, 0, 0.7); font-weight: $font-weight-medium;
}

.gantt-legend {
  display: flex; gap: $spacing-lg; margin-top: $spacing-sm; padding: $spacing-xs 0;
}
.legend-item {
  display: flex; align-items: center; gap: $spacing-xs;
  font-size: $font-size-xs; color: $color-text-secondary;
}
.legend-dot {
  width: 8px; height: 8px; border-radius: 2px;
}
</style>
