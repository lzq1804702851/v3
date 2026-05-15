<script setup lang="ts">
// 拓扑图组件 — 后续集成 AntV G6
// 安装: npm install @antv/g6
</script>

<template>
  <div class="topology-chart">
    <div class="chart-placeholder">
      <p>拓扑图组件</p>
      <p class="hint">请安装 @antv/g6 后集成</p>
    </div>
  </div>
</template>

<style scoped lang="scss">
@use '@/styles/variables' as *;

.topology-chart {
  width: 100%;
  height: 100%;
}

.chart-placeholder {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 100%;
  color: $color-text-secondary;
  border: 1px dashed $color-border-base;
  border-radius: $border-radius-md;
}

.hint {
  margin-top: $spacing-sm;
  font-size: $font-size-xs;
  color: $color-text-tertiary;
}
</style>
