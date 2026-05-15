<script setup lang="ts">
import { computed } from 'vue'

interface TabItem {
  key: string
  label: string
}

const props = withDefaults(defineProps<{
  tabs?: TabItem[]
  modelValue?: string
}>(), {
  tabs: () => [],
  modelValue: '',
})

const emit = defineEmits<{
  'update:modelValue': [value: string]
}>()

const currentKey = computed(() => props.modelValue || props.tabs[0]?.key || '')

function handleTabClick(key: string) {
  emit('update:modelValue', key)
}
</script>

<template>
  <div class="sc-tab">
    <div class="sc-tab__nav">
      <div
        v-for="tab in tabs"
        :key="tab.key"
        class="sc-tab__item"
        :class="{ active: currentKey === tab.key }"
        @click="handleTabClick(tab.key)"
      >
        {{ tab.label }}
      </div>
    </div>
    <div class="sc-tab__content">
      <slot :active-key="currentKey" />
    </div>
  </div>
</template>

<style scoped lang="scss">
@use '@/styles/variables' as *;

.sc-tab {
  display: flex;
  flex-direction: column;
}

.sc-tab__nav {
  display: flex;
  gap: 2px;
  border-bottom: 1px solid $color-border-base;
}

.sc-tab__item {
  padding: $spacing-sm $spacing-base;
  color: $color-text-secondary;
  font-size: $font-size-sm;
  cursor: pointer;
  transition: all $transition-fast;
  border-bottom: 2px solid transparent;

  &:hover {
    color: $color-text-primary;
  }

  &.active {
    color: $color-accent;
    border-bottom-color: $color-accent;
  }
}

.sc-tab__content {
  padding: $spacing-base;
}
</style>
