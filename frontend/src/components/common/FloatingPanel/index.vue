<script setup lang="ts">
import { ref } from 'vue'

withDefaults(defineProps<{
  visible?: boolean
  position?: 'bottom-left' | 'bottom-right'
}>(), {
  visible: false,
  position: 'bottom-right',
})

const emit = defineEmits<{
  'update:visible': [value: boolean]
}>()

const isExpanded = ref(true)

function toggleExpand() {
  isExpanded.value = !isExpanded.value
}

function handleClose() {
  emit('update:visible', false)
}
</script>

<template>
  <Teleport to="body">
    <Transition name="floating">
      <div v-if="visible" class="floating-panel" :class="[position, { collapsed: !isExpanded }]">
        <div class="panel-header">
          <slot name="header" />
          <div class="panel-actions">
            <button class="action-btn" @click="toggleExpand">{{ isExpanded ? 'v' : '^' }}</button>
            <button class="action-btn" @click="handleClose">x</button>
          </div>
        </div>
        <div v-if="isExpanded" class="panel-body">
          <slot />
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped lang="scss">
@use '@/styles/variables' as *;

.floating-panel {
  position: fixed;
  bottom: $spacing-lg;
  width: 400px;
  max-height: 50vh;
  background: $color-bg-surface;
  border: 1px solid $color-border-base;
  border-radius: $border-radius-lg;
  box-shadow: $shadow-glow-strong;
  z-index: $z-index-popover;
  overflow: hidden;
  display: flex;
  flex-direction: column;

  &.bottom-left { left: $spacing-lg; }
  &.bottom-right { right: $spacing-lg; }

  &.collapsed .panel-header {
    border-bottom: none;
  }
}

.panel-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: $spacing-sm $spacing-base;
  border-bottom: 1px solid $color-border-light;
}

.panel-actions {
  display: flex;
  gap: $spacing-xs;
}

.action-btn {
  width: 24px;
  height: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: $color-text-tertiary;
  border-radius: $border-radius-sm;
  font-size: $font-size-xs;
  transition: all $transition-fast;

  &:hover {
    background: $color-bg-hover;
    color: $color-text-primary;
  }
}

.panel-body {
  flex: 1;
  padding: $spacing-base;
  overflow: auto;
}

.floating-enter-active,
.floating-leave-active {
  transition: all $transition-base;
}

.floating-enter-from,
.floating-leave-to {
  opacity: 0;
  transform: translateY(20px);
}
</style>
