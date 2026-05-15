<script setup lang="ts">
withDefaults(defineProps<{
  type?: 'primary' | 'success' | 'warning' | 'danger' | 'default'
  size?: 'small' | 'medium' | 'large'
  disabled?: boolean
  loading?: boolean
}>(), {
  type: 'default',
  size: 'medium',
  disabled: false,
  loading: false,
})

defineEmits<{
  click: [event: MouseEvent]
}>()
</script>

<template>
  <button
    class="sc-button"
    :class="[`sc-button--${type}`, `sc-button--${size}`]"
    :disabled="disabled || loading"
    @click="$emit('click', $event)"
  >
    <span v-if="loading" class="btn-loading">...</span>
    <slot />
  </button>
</template>

<style scoped lang="scss">
@use '@/styles/variables' as *;

.sc-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: $spacing-xs;
  border: 1px solid $color-border-base;
  border-radius: $border-radius-base;
  color: $color-text-primary;
  background: $color-bg-elevated;
  font-weight: $font-weight-medium;
  cursor: pointer;
  transition: all $transition-fast;

  &:hover {
    border-color: $color-accent;
    box-shadow: $shadow-glow;
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }

  // 尺寸
  &--small { height: 28px; padding: 0 $spacing-sm; font-size: $font-size-xs; }
  &--medium { height: 36px; padding: 0 $spacing-base; font-size: $font-size-base; }
  &--large { height: 44px; padding: 0 $spacing-lg; font-size: $font-size-md; }

  // 类型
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
}

.btn-loading {
  margin-right: $spacing-xs;
}
</style>
