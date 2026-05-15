<script setup lang="ts">
import CesiumBackground from './CesiumBackground/index.vue'
import TopBar from './TopBar/index.vue'
import LeftPanel from './LeftPanel/index.vue'
import RightPanel from './RightPanel/index.vue'
import FloatingPanel from './FloatingPanel/index.vue'
</script>

<template>
  <div class="app-layout">
    <!-- 第一层：Cesium 地图背景（全屏） -->
    <CesiumBackground />

    <!-- 第二层：所有 UI 面板悬浮在地图之上 -->
    <div class="ui-overlay">
      <!-- 顶部标题导航栏 -->
      <TopBar class="overlay-topbar" />

      <!-- 主体区域：左Tab + 中央透明区 + 右Tab -->
      <div class="overlay-body">
        <LeftPanel class="overlay-left" />
        <div class="overlay-center">
          <!-- 中央透明区：可以看到地图，悬浮窗可覆盖在此 -->
        </div>
        <RightPanel class="overlay-right" />
      </div>
    </div>

    <!-- 全局悬浮面板（底部） -->
    <FloatingPanel />
  </div>
</template>

<style scoped lang="scss">
@use '@/styles/variables' as *;

.app-layout {
  position: relative;
  width: 100vw;
  height: 100vh;
  overflow: hidden;
}

.ui-overlay {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  width: 100%;
  height: 100%;
  pointer-events: none;

  > * {
    pointer-events: auto;
  }
}

.overlay-topbar {
  flex-shrink: 0;
}

.overlay-body {
  display: flex;
  flex: 1;
  overflow: hidden;
  pointer-events: none;

  > * {
    pointer-events: auto;
  }
}

.overlay-left {
  flex-shrink: 0;
}

.overlay-center {
  flex: 1;
  pointer-events: none;
}

.overlay-right {
  flex-shrink: 0;
}
</style>
