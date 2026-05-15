<script setup lang="ts">
import { ref } from 'vue'

const activeTab1 = ref('situation')
const activeTab2 = ref('force')
const activeTab3 = ref('intel')

const tabs1 = [
  { key: 'situation', label: '综合态势' },
  { key: 'force', label: '兵力部署' },
  { key: 'operation', label: '作战方案' },
  { key: 'intel', label: '情报分析' },
]

const tabs2 = [
  { key: 'force', label: '美军兵力' },
  { key: 'israel', label: '以军兵力' },
  { key: 'iran', label: '伊朗兵力' },
]

const tabs3 = [
  { key: 'intel', label: '卫星侦察' },
  { key: 'signal', label: '信号情报' },
  { key: 'osint', label: '开源情报' },
]
</script>

<template>
  <section id="tabs" class="section">
    <h2 class="section-title">Tab栏 Tab</h2>
    <p class="section-desc">标签页导航组件，支持 v-model 双向绑定和下划线指示器动画。</p>

    <div class="demo-block">
      <h3 class="demo-label">基础 Tab（顶部导航风格）</h3>
      <div class="sc-tab">
        <div class="sc-tab__nav">
          <div
            v-for="tab in tabs1"
            :key="tab.key"
            class="sc-tab__item"
            :class="{ active: activeTab1 === tab.key }"
            @click="activeTab1 = tab.key"
          >
            {{ tab.label }}
          </div>
        </div>
        <div class="sc-tab__content">
          <div v-if="activeTab1 === 'situation'" class="tab-panel">当前中东战区态势总览：以军持续加沙地面行动，美军航母战斗群部署波斯湾。</div>
          <div v-if="activeTab1 === 'force'" class="tab-panel">艾森豪威尔号航母战斗群(波斯湾) | F-35A中队(阿联酋)</div>
          <div v-if="activeTab1 === 'operation'" class="tab-panel">代号"铁剑"行动 | 目标: 清除哈马斯军事能力</div>
          <div v-if="activeTab1 === 'intel'" class="tab-panel">最近过境: KH-11 03:22 UTC | 覆盖: 伊朗伊斯法罕核设施</div>
        </div>
      </div>
    </div>

    <div class="demo-block">
      <h3 class="demo-label">紧凑 Tab（兵力面板风格）</h3>
      <div class="sc-tab sc-tab--compact">
        <div class="sc-tab__nav">
          <div
            v-for="tab in tabs2"
            :key="tab.key"
            class="sc-tab__item"
            :class="{ active: activeTab2 === tab.key }"
            @click="activeTab2 = tab.key"
          >
            {{ tab.label }}
          </div>
        </div>
        <div class="sc-tab__content">
          <div v-if="activeTab2 === 'force'" class="tab-panel">美军：艾森豪威尔号航母战斗群 | F-35A | 爱国者防空连</div>
          <div v-if="activeTab2 === 'israel'" class="tab-panel">以军：第162装甲师 | 第98伞兵师 | 铁穹系统×15组</div>
          <div v-if="activeTab2 === 'iran'" class="tab-panel">伊朗：革命卫队圣城旅 | 弹道导弹部队 | 无人机部队</div>
        </div>
      </div>
    </div>

    <div class="demo-block">
      <h3 class="demo-label">发光指示器 Tab（情报面板风格）</h3>
      <div class="sc-tab sc-tab--glow">
        <div class="sc-tab__nav">
          <div
            v-for="tab in tabs3"
            :key="tab.key"
            class="sc-tab__item"
            :class="{ active: activeTab3 === tab.key }"
            @click="activeTab3 = tab.key"
          >
            {{ tab.label }}
          </div>
        </div>
        <div class="sc-tab__content">
          <div v-if="activeTab3 === 'intel'" class="tab-panel">卫星侦察: KH-11过境 | 热成像检测到异常活动</div>
          <div v-if="activeTab3 === 'signal'" class="tab-panel">信号情报: 截获加密通信增加340% | VHF/UHF频段</div>
          <div v-if="activeTab3 === 'osint'" class="tab-panel">开源情报: 社交媒体监控 | 船舶AIS追踪</div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped lang="scss">
@use '@/styles/variables' as *;

.section { margin-bottom: $spacing-2xl; }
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

.sc-tab {
  &__nav {
    display: flex;
    gap: 2px;
    border-bottom: 1px solid $color-border-base;
  }
  &__item {
    padding: $spacing-sm $spacing-base;
    color: $color-text-secondary;
    font-size: $font-size-sm;
    cursor: pointer;
    transition: all $transition-fast;
    border-bottom: 2px solid transparent;
    &:hover { color: $color-text-primary; }
    &.active {
      color: $color-accent;
      border-bottom-color: $color-accent;
    }
  }
  &__content {
    padding: $spacing-base;
  }
  &--compact &__item {
    padding: $spacing-xs $spacing-sm;
    font-size: $font-size-xs;
  }
  &--glow &__item.active {
    text-shadow: 0 0 8px rgba(0, 212, 255, 0.5);
    &::after {
      content: '';
      display: block;
      height: 2px;
      background: $color-accent;
      box-shadow: 0 0 8px $color-accent;
      animation: tab-glow 1.5s ease-in-out infinite alternate;
    }
  }
}

.tab-panel {
  color: $color-text-primary;
  font-size: $font-size-sm;
  line-height: $line-height-relaxed;
}

@keyframes tab-glow {
  0% { box-shadow: 0 0 4px rgba(0, 212, 255, 0.3); }
  100% { box-shadow: 0 0 12px rgba(0, 212, 255, 0.7); }
}
</style>
