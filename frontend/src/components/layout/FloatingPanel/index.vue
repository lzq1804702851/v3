<script setup lang="ts">
import { ref, onUnmounted } from 'vue'
import { useAppStore } from '@/stores/app'
import { storeToRefs } from 'pinia'

const appStore = useAppStore()
const { floatingVisible, floatingTabs, activeFloatingTab } = storeToRefs(appStore)

const panelHeight = ref(200)
const isDragging = ref(false)
const startY = ref(0)
const startHeight = ref(0)
let dragMoveHandler: ((e: MouseEvent) => void) | null = null
let dragEndHandler: (() => void) | null = null

function cleanupDrag() {
  if (dragMoveHandler) {
    document.removeEventListener('mousemove', dragMoveHandler)
    dragMoveHandler = null
  }
  if (dragEndHandler) {
    document.removeEventListener('mouseup', dragEndHandler)
    dragEndHandler = null
  }
  isDragging.value = false
}

function handleDragStart(e: MouseEvent) {
  isDragging.value = true
  startY.value = e.clientY
  startHeight.value = panelHeight.value

  dragMoveHandler = (moveEvent: MouseEvent) => {
    if (!isDragging.value) return
    const delta = startY.value - moveEvent.clientY
    panelHeight.value = Math.min(500, Math.max(120, startHeight.value + delta))
  }

  dragEndHandler = () => {
    isDragging.value = false
    cleanupDrag()
  }

  document.addEventListener('mousemove', dragMoveHandler)
  document.addEventListener('mouseup', dragEndHandler)
}

onUnmounted(cleanupDrag)
</script>

<template>
  <Teleport to="body">
    <Transition name="float">
      <div
        v-if="floatingVisible"
        class="floating-panel"
        :style="{ height: `${panelHeight}px` }"
      >
        <!-- 拖拽手柄 -->
        <div class="panel-handle" @mousedown="handleDragStart">
          <div class="handle-line" />
        </div>

        <!-- Tab 栏 -->
        <div class="panel-tabs">
          <button
            v-for="tab in floatingTabs"
            :key="tab.key"
            class="float-tab"
            :class="{ active: activeFloatingTab === tab.key }"
            @click="appStore.clickFloatingTab(tab.key)"
          >
            {{ tab.title }}
          </button>
          <button class="float-close" @click="appStore.hideFloating">x</button>
        </div>

        <!-- Tab 内容 -->
        <div class="panel-body">
          <div v-if="activeFloatingTab === 'float-log'" class="tab-content">
            <div class="log-line"><span class="log-time">19:42:01</span> <span class="log-info">[INFO]</span> 系统启动完成</div>
            <div class="log-line"><span class="log-time">19:42:02</span> <span class="log-info">[INFO]</span> 数据库连接成功</div>
            <div class="log-line"><span class="log-time">19:42:03</span> <span class="log-warn">[WARN]</span> 检测到 2 个待处理任务</div>
            <div class="log-line"><span class="log-time">19:42:05</span> <span class="log-info">[INFO]</span> WebSocket 服务已就绪</div>
            <div class="log-line"><span class="log-time">19:42:06</span> <span class="log-success">[OK]</span> 所有服务健康检查通过</div>
          </div>
          <div v-else-if="activeFloatingTab === 'float-output'" class="tab-content">
            <p class="output-text">输出信息面板 — 可展示命令执行结果、数据处理输出等。</p>
          </div>
          <div v-else-if="activeFloatingTab === 'float-debug'" class="tab-content">
            <p class="output-text">调试面板 — 可展示实时变量、网络请求、性能指标等。</p>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped lang="scss">
@use '@/styles/variables' as *;

.floating-panel {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  z-index: $z-index-modal;
  display: flex;
  flex-direction: column;
  background: rgba($color-bg-surface, 0.9);
  backdrop-filter: blur(10px);
  border-top: 1px solid $color-accent;
  box-shadow: 0 -4px 20px rgba(0, 0, 0, 0.5);
}

.panel-handle {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 6px;
  cursor: ns-resize;

  &:hover .handle-line {
    background: $color-accent;
  }
}

.handle-line {
  width: 40px;
  height: 2px;
  background: $color-border-base;
  border-radius: 1px;
  transition: background $transition-fast;
}

.panel-tabs {
  display: flex;
  align-items: center;
  gap: 2px;
  height: 34px;
  padding: 0 $spacing-base;
  border-bottom: 1px solid $color-border-light;
}

.float-tab {
  height: 26px;
  padding: 0 $spacing-md;
  color: $color-text-secondary;
  font-size: $font-size-xs;
  border-radius: $border-radius-sm $border-radius-sm 0 0;
  cursor: pointer;
  transition: all $transition-fast;

  &:hover {
    color: $color-text-primary;
  }

  &.active {
    color: $color-accent;
    background: $color-bg-active;
  }
}

.float-close {
  margin-left: auto;
  width: 24px;
  height: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: $color-text-tertiary;
  font-size: $font-size-xs;
  border-radius: $border-radius-sm;

  &:hover {
    color: $color-danger;
    background: rgba($color-danger, 0.15);
  }
}

.panel-body {
  flex: 1;
  overflow: auto;
  padding: $spacing-sm $spacing-base;
}

.tab-content {
  font-family: $font-family-code;
  font-size: $font-size-xs;
  line-height: 1.8;
}

.log-line {
  color: $color-text-secondary;
}

.log-time {
  color: $color-text-tertiary;
  margin-right: $spacing-sm;
}

.log-info { color: $color-info; }
.log-warn { color: $color-warning; }
.log-success { color: $color-success; }

.output-text {
  color: $color-text-secondary;
  font-size: $font-size-sm;
}

.float-enter-active,
.float-leave-active {
  transition: transform $transition-base, opacity $transition-base;
}

.float-enter-from,
.float-leave-to {
  transform: translateY(100%);
  opacity: 0;
}
</style>
