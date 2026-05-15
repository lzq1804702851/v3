<script setup lang="ts">
withDefaults(defineProps<{
  title?: string
  bordered?: boolean
  shadow?: boolean
}>(), {
  title: '',
  bordered: true,
  shadow: false,
})
</script>

<template>
  <div class="sc-content-box" :class="{ bordered, shadow, 'has-title': title }">
    <div v-if="title" class="box-header">
      <span class="box-title">{{ title }}</span>
      <slot name="header-extra" />
    </div>
    <div class="box-body">
      <slot />
    </div>
  </div>
</template>

<style scoped lang="scss">
@use '@/styles/variables' as *;

.sc-content-box {
  background: $color-bg-surface;
  border-radius: $border-radius-md;
  overflow: hidden;

  &.bordered {
    border: 1px solid $color-border-base;
  }

  &.shadow {
    box-shadow: $shadow-glow;
  }
}

.box-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: $spacing-sm $spacing-base;
  border-bottom: 1px solid $color-border-light;
}

.box-title {
  color: $color-accent;
  font-size: $font-size-base;
  font-weight: $font-weight-medium;
}

.box-body {
  padding: $spacing-base;
}
</style>
