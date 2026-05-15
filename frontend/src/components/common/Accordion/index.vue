<script setup lang="ts">
import { ref } from 'vue'

interface AccordionItem {
  key: string
  title: string
  defaultOpen?: boolean
}

const props = withDefaults(defineProps<{
  items?: AccordionItem[]
}>(), {
  items: () => [],
})

const openKeys = ref<Set<string>>(
  new Set(props.items.filter((i) => i.defaultOpen).map((i) => i.key)),
)

function toggle(key: string) {
  if (openKeys.value.has(key)) {
    openKeys.value.delete(key)
  } else {
    openKeys.value.add(key)
  }
}
</script>

<template>
  <div class="sc-accordion">
    <div v-for="item in items" :key="item.key" class="accordion-item">
      <div class="accordion-header" @click="toggle(item.key)">
        <span class="accordion-title">{{ item.title }}</span>
        <span class="accordion-arrow" :class="{ open: openKeys.has(item.key) }">&#9656;</span>
      </div>
      <div v-if="openKeys.has(item.key)" class="accordion-body">
        <slot :name="item.key" :item="item" />
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
@use '@/styles/variables' as *;

.accordion-item {
  border: 1px solid $color-border-light;
  border-radius: $border-radius-base;
  overflow: hidden;

  & + & {
    margin-top: $spacing-xs;
  }
}

.accordion-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: $spacing-sm $spacing-base;
  background: $color-bg-elevated;
  cursor: pointer;
  transition: background $transition-fast;

  &:hover {
    background: $color-bg-hover;
  }
}

.accordion-title {
  color: $color-text-primary;
  font-size: $font-size-base;
}

.accordion-arrow {
  color: $color-text-tertiary;
  transition: transform $transition-fast;

  &.open {
    transform: rotate(90deg);
  }
}

.accordion-body {
  padding: $spacing-base;
  background: $color-bg-surface;
  border-top: 1px solid $color-border-light;
}
</style>
