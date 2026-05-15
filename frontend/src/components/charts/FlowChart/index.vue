<script setup lang="ts">
// 流程图组件 — 后续集成 LogicFlow
// 安装: npm install @logicflow/core @logicflow/extension
</script>

<template>
  <div class="flow-chart">
    <div class="chart-placeholder">
      <p>流程图组件</p>
      <p class="hint">请安装 @logicflow/core 后集成</p>
    </div>
  </div>
</template>

<style scoped lang="scss">
@use '@/styles/variables' as *;

.flow-chart {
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
