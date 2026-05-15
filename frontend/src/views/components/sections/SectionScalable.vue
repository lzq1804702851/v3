<script setup lang="ts">
import { ref } from 'vue'

const scaleValue = ref(100)
const minScale = 50
const maxScale = 200

function setScale(val: number) {
  scaleValue.value = Math.max(minScale, Math.min(maxScale, val))
}
</script>

<template>
  <section id="scalable" class="section">
    <h2 class="section-title">可缩放容器 ScalableContainer</h2>
    <p class="section-desc">支持缩放的内容容器，适用于地图区域缩放、态势图放大查看等场景。</p>

    <div class="demo-block">
      <h3 class="demo-label">拖拽缩放容器（模拟态势面板）</h3>
      <div class="scale-controls">
        <button class="scale-btn" @click="setScale(scaleValue - 25)">-</button>
        <input
          v-model.number="scaleValue"
          type="range"
          :min="minScale"
          :max="maxScale"
          :step="5"
          class="scale-slider"
        />
        <button class="scale-btn" @click="setScale(scaleValue + 25)">+</button>
        <span class="scale-value">{{ scaleValue }}%</span>
        <button class="scale-btn" @click="setScale(100)">重置</button>
      </div>

      <div class="scalable-viewport">
        <div
          class="scalable-content"
          :style="{ transform: `scale(${scaleValue / 100})`, transformOrigin: 'top left' }"
        >
          <div class="mini-map">
            <div class="map-region" style="top: 10%; left: 30%;">
              <span class="map-dot friendly"></span>
              <span class="map-label">美军航母</span>
            </div>
            <div class="map-region" style="top: 25%; left: 55%;">
              <span class="map-dot friendly"></span>
              <span class="map-label">以军阵地</span>
            </div>
            <div class="map-region" style="top: 40%; left: 70%;">
              <span class="map-dot enemy"></span>
              <span class="map-label">伊朗基地</span>
            </div>
            <div class="map-region" style="top: 55%; left: 35%;">
              <span class="map-dot warning"></span>
              <span class="map-label">胡塞导弹</span>
            </div>
            <div class="map-region" style="top: 20%; left: 45%;">
              <span class="map-dot neutral"></span>
              <span class="map-label">约旦</span>
            </div>
          </div>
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

.scale-controls {
  display: flex; align-items: center; gap: $spacing-sm; margin-bottom: $spacing-sm;
}
.scale-btn {
  width: 28px; height: 28px; display: flex; align-items: center; justify-content: center;
  background: $color-bg-elevated; border: 1px solid $color-border-base;
  border-radius: $border-radius-base; color: $color-text-primary; cursor: pointer;
  font-size: $font-size-md;
  &:hover { border-color: $color-accent; color: $color-accent; }
}
.scale-slider {
  flex: 1; height: 4px; -webkit-appearance: none; appearance: none;
  background: $color-border-base; border-radius: 2px; outline: none;
  &::-webkit-slider-thumb {
    -webkit-appearance: none; width: 14px; height: 14px;
    background: $color-accent; border-radius: 50%; cursor: pointer;
  }
}
.scale-value {
  font-family: $font-family-digital; color: $color-accent;
  font-size: $font-size-sm; min-width: 40px; text-align: center;
}

.scalable-viewport {
  height: 250px; overflow: auto; background: $color-bg-base;
  border: 1px solid $color-border-light; border-radius: $border-radius-base;
}
.scalable-content {
  width: 500px; height: 400px; transition: transform $transition-base;
}
.mini-map {
  position: relative; width: 100%; height: 100%;
  background:
    radial-gradient(circle at 50% 40%, rgba($color-accent, 0.05) 0%, transparent 60%);
}
.map-region {
  position: absolute; display: flex; align-items: center; gap: 4px;
}
.map-dot {
  width: 10px; height: 10px; border-radius: 50%;
  &.friendly { background: $color-success; box-shadow: 0 0 6px rgba($color-success, 0.5); }
  &.enemy { background: $color-danger; box-shadow: 0 0 6px rgba($color-danger, 0.5); animation: enemy-pulse 1.5s infinite; }
  &.warning { background: $color-warning; box-shadow: 0 0 6px rgba($color-warning, 0.5); }
  &.neutral { background: $color-info; box-shadow: 0 0 6px rgba($color-info, 0.3); }
}
.map-label {
  font-size: 10px; color: $color-text-secondary;
  background: rgba($color-bg-base, 0.8); padding: 1px 4px;
  border-radius: 2px; white-space: nowrap;
}

@keyframes enemy-pulse {
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.3); }
}
</style>
