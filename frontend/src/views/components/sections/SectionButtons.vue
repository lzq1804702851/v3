<script setup lang="ts">
import { ref } from 'vue'

const loading = ref(false)
function simulateLoading() {
  loading.value = true
  setTimeout(() => { loading.value = false }, 2000)
}
</script>

<template>
  <section id="buttons" class="section">
    <h2 class="section-title">按钮 Button</h2>
    <p class="section-desc">科幻风格按钮组件，支持 5 种类型、3 种尺寸、加载状态和禁用状态。</p>

    <div class="demo-block">
      <h3 class="demo-label">按钮类型</h3>
      <div class="demo-row">
        <button class="sc-btn sc-btn--default">默认按钮</button>
        <button class="sc-btn sc-btn--primary">主要按钮</button>
        <button class="sc-btn sc-btn--success">成功按钮</button>
        <button class="sc-btn sc-btn--warning">警告按钮</button>
        <button class="sc-btn sc-btn--danger">危险按钮</button>
      </div>
    </div>

    <div class="demo-block">
      <h3 class="demo-label">按钮尺寸</h3>
      <div class="demo-row">
        <button class="sc-btn sc-btn--primary sc-btn--small">小号按钮</button>
        <button class="sc-btn sc-btn--primary sc-btn--medium">中号按钮</button>
        <button class="sc-btn sc-btn--primary sc-btn--large">大号按钮</button>
      </div>
    </div>

    <div class="demo-block">
      <h3 class="demo-label">按钮状态</h3>
      <div class="demo-row">
        <button class="sc-btn sc-btn--primary" :disabled="loading" @click="simulateLoading">
          {{ loading ? '加载中...' : '点击加载' }}
        </button>
        <button class="sc-btn sc-btn--primary" disabled>禁用状态</button>
        <button class="sc-btn sc-btn--danger" disabled>禁用危险</button>
      </div>
    </div>

    <div class="demo-block">
      <h3 class="demo-label">发光按钮（特殊场景）</h3>
      <div class="demo-row">
        <button class="sc-btn sc-btn--primary sc-btn--glow">发光主要</button>
        <button class="sc-btn sc-btn--danger sc-btn--glow">发光危险</button>
        <button class="sc-btn sc-btn--success sc-btn--glow">发光成功</button>
      </div>
    </div>
  </section>
</template>

<style scoped lang="scss">
@use '@/styles/variables' as *;

.section {
  margin-bottom: $spacing-2xl;
}

.section-title {
  color: $color-accent;
  font-size: $font-size-xl;
  margin-bottom: $spacing-xs;
  padding-bottom: $spacing-sm;
  border-bottom: 1px solid $color-border-base;
}

.section-desc {
  color: $color-text-secondary;
  font-size: $font-size-sm;
  margin-bottom: $spacing-lg;
}

.demo-block {
  margin-bottom: $spacing-lg;
  padding: $spacing-base;
  background: $color-bg-surface;
  border: 1px solid $color-border-light;
  border-radius: $border-radius-md;
}

.demo-label {
  color: $color-text-secondary;
  font-size: $font-size-sm;
  margin-bottom: $spacing-sm;
}

.demo-row {
  display: flex;
  flex-wrap: wrap;
  gap: $spacing-sm;
  align-items: center;
}

.sc-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border: 1px solid $color-border-base;
  border-radius: $border-radius-base;
  color: $color-text-primary;
  background: $color-bg-elevated;
  font-weight: $font-weight-medium;
  cursor: pointer;
  transition: all $transition-fast;
  font-family: inherit;

  &:hover {
    border-color: $color-accent;
    box-shadow: $shadow-glow;
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }

  &--small { height: 28px; padding: 0 $spacing-sm; font-size: $font-size-xs; }
  &--medium { height: 36px; padding: 0 $spacing-base; font-size: $font-size-base; }
  &--large { height: 44px; padding: 0 $spacing-lg; font-size: $font-size-md; }

  &--primary {
    color: $color-text-inverse;
    background: linear-gradient(135deg, $color-primary, $color-accent);
    border-color: transparent;
  }

  &--success {
    color: $color-bg-base;
    background: $color-success;
    border-color: transparent;
  }

  &--warning {
    color: $color-bg-base;
    background: $color-warning;
    border-color: transparent;
  }

  &--danger {
    color: #fff;
    background: $color-danger;
    border-color: transparent;
  }

  &--glow {
    animation: btn-glow 2s ease-in-out infinite alternate;
  }
}

@keyframes btn-glow {
  0% { box-shadow: 0 0 5px rgba(0, 212, 255, 0.3); }
  100% { box-shadow: 0 0 20px rgba(0, 212, 255, 0.6), 0 0 40px rgba(0, 212, 255, 0.2); }
}
</style>
