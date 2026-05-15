<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'

// 横向跑马灯
const hScrollRef = ref<HTMLDivElement>()
let hAnimId = 0
const hSpeed = 1
const hMessages = [
  '⚠ 威胁预警: 伊朗弹道导弹部队进入战备状态',
  '📢 态势更新: 以军第162师在拉法持续推进',
  '🚨 红海警报: 胡塞武装发射反舰导弹',
  '📡 情报速报: 截获黎巴嫩方向加密通信增加340%',
  '🛡 防空状态: 美军驱逐舰成功拦截3枚巡航导弹',
  '📍 位置更新: 艾森豪威尔号航母战斗群通过霍尔木兹海峡',
]

// 纵向跑马灯
const vScrollRef = ref<HTMLDivElement>()
let vAnimId = 0
const vSpeed = 0.5
const vItems = [
  { time: '14:35', text: '美军CENTCOM更新战区态势图', level: 'info' },
  { time: '14:32', text: '系统自动同步卫星情报数据', level: 'info' },
  { time: '14:28', text: '预警: 伊朗无人机群活动异常', level: 'warning' },
  { time: '14:22', text: '以军完成加沙南部清剿第3阶段', level: 'info' },
  { time: '14:18', text: '胡塞武装向红海商船发射导弹', level: 'danger' },
  { time: '14:15', text: '爱国者防空系统进入待命状态', level: 'warning' },
  { time: '14:10', text: '分析师加载剧本A推演数据', level: 'info' },
  { time: '14:05', text: '网络攻击检测: 23,417次/24h', level: 'danger' },
]

function animateHorizontal() {
  if (!hScrollRef.value) return
  const el = hScrollRef.value
  el.scrollLeft += hSpeed
  if (el.scrollLeft >= el.scrollWidth / 2) {
    el.scrollLeft = 0
  }
  hAnimId = requestAnimationFrame(animateHorizontal)
}

function animateVertical() {
  if (!vScrollRef.value) return
  const el = vScrollRef.value
  el.scrollTop += vSpeed
  if (el.scrollTop >= el.scrollHeight / 2) {
    el.scrollTop = 0
  }
  vAnimId = requestAnimationFrame(animateVertical)
}

onMounted(() => {
  hAnimId = requestAnimationFrame(animateHorizontal)
  vAnimId = requestAnimationFrame(animateVertical)
})

onUnmounted(() => {
  cancelAnimationFrame(hAnimId)
  cancelAnimationFrame(vAnimId)
})
</script>

<template>
  <section id="marquee" class="section">
    <h2 class="section-title">跑马灯 Marquee</h2>
    <p class="section-desc">支持横向和纵向滚动，用于实时态势播报和事件日志展示。</p>

    <div class="demo-block">
      <h3 class="demo-label">横向跑马灯（实时态势播报）</h3>
      <div class="h-marquee">
        <div ref="hScrollRef" class="h-marquee__track">
          <span class="h-marquee__content">{{ hMessages.join('　　　　') }}</span>
          <span class="h-marquee__content">{{ hMessages.join('　　　　') }}</span>
        </div>
      </div>
    </div>

    <div class="demo-block">
      <h3 class="demo-label">纵向跑马灯（事件时间轴）</h3>
      <div class="v-marquee">
        <div ref="vScrollRef" class="v-marquee__track">
          <div
            v-for="(item, idx) in [...vItems, ...vItems]"
            :key="idx"
            class="v-marquee__item"
            :class="`level-${item.level}`"
          >
            <span class="item-time">{{ item.time }}</span>
            <span class="item-dot"></span>
            <span class="item-text">{{ item.text }}</span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped lang="scss">
@use '@/styles/variables' as *;

.section { margin-bottom: $spacing-2xl; }
.section-title {
  color: $color-accent; font-size: $font-size-xl;
  margin-bottom: $spacing-xs; padding-bottom: $spacing-sm;
  border-bottom: 1px solid $color-border-base;
}
.section-desc { color: $color-text-secondary; font-size: $font-size-sm; margin-bottom: $spacing-lg; }
.demo-block {
  margin-bottom: $spacing-lg; padding: $spacing-base;
  background: $color-bg-surface; border: 1px solid $color-border-light; border-radius: $border-radius-md;
}
.demo-label { color: $color-text-secondary; font-size: $font-size-sm; margin-bottom: $spacing-sm; }

.h-marquee {
  height: 36px; overflow: hidden; background: $color-bg-elevated;
  border: 1px solid $color-border-base; border-radius: $border-radius-base;
  &__track {
    display: flex; height: 100%; overflow: hidden; white-space: nowrap;
    align-items: center;
  }
  &__content {
    display: inline-block; padding-right: 100px;
    color: $color-accent; font-size: $font-size-sm;
    animation: none;
  }
}

.v-marquee {
  height: 200px; overflow: hidden; background: $color-bg-elevated;
  border: 1px solid $color-border-base; border-radius: $border-radius-base;
  &__track {
    overflow: hidden;
  }
  &__item {
    display: flex; align-items: center; gap: $spacing-sm;
    padding: $spacing-xs $spacing-base; font-size: $font-size-sm;
  }
}

.item-time {
  color: $color-text-tertiary; font-size: $font-size-xs;
  font-family: $font-family-digital; min-width: 40px;
}
.item-dot {
  width: 6px; height: 6px; border-radius: 50%;
  background: $color-info; flex-shrink: 0;
}
.item-text { color: $color-text-primary; }

.level-info .item-dot { background: $color-info; }
.level-warning .item-dot { background: $color-warning; }
.level-danger .item-dot {
  background: $color-danger;
  animation: dot-pulse 1s ease-in-out infinite;
}

@keyframes dot-pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.3; }
}
</style>
