<script setup lang="ts">
import { ref, reactive } from 'vue'

const formData = reactive({
  scenarioName: '剧本A: 全面升级',
  scenarioType: 'full',
  missileCount: 1000,
  interceptSystem: 'arrow3',
  startTime: '2024-10-07T06:00',
  windSpeed: 15,
  visibility: 'good',
  description: '假设伊朗发射1000枚弹道导弹齐射，美以联合拦截系统应对。',
  autoSave: true,
  showLog: false,
})

const submitted = ref(false)

function handleSubmit() {
  submitted.value = true
  setTimeout(() => { submitted.value = false }, 3000)
}

const scenarioTypes = [
  { value: 'full', label: '全面升级' },
  { value: 'limited', label: '有限打击' },
  { value: 'blockade', label: '海上封锁' },
  { value: 'proxy', label: '代理人战争' },
]

const interceptSystems = [
  { value: 'arrow3', label: '箭-3 (高空拦截)' },
  { value: 'davidsling', label: '大卫弹弓 (中程)' },
  { value: 'irondome', label: '铁穹 (短程)' },
  { value: 'thaad', label: '萨德 (战区高空)' },
]

const visibilityOptions = [
  { value: 'excellent', label: '极好' },
  { value: 'good', label: '良好' },
  { value: 'moderate', label: '一般' },
  { value: 'poor', label: '差' },
]
</script>

<template>
  <section id="form" class="section">
    <h2 class="section-title">表单 Form</h2>
    <p class="section-desc">科幻风格表单组件，用于推演参数配置和方案创建。</p>

    <div class="demo-block">
      <h3 class="demo-label">推演剧本配置表单</h3>
      <form class="sc-form" @submit.prevent="handleSubmit">
        <div class="form-row">
          <div class="form-field">
            <label class="form-label">剧本名称</label>
            <input v-model="formData.scenarioName" type="text" class="sc-input" placeholder="输入剧本名称" />
          </div>
          <div class="form-field">
            <label class="form-label">冲突类型</label>
            <select v-model="formData.scenarioType" class="sc-select">
              <option v-for="t in scenarioTypes" :key="t.value" :value="t.value">{{ t.label }}</option>
            </select>
          </div>
        </div>

        <div class="form-row">
          <div class="form-field">
            <label class="form-label">导弹数量</label>
            <input v-model.number="formData.missileCount" type="number" class="sc-input" min="0" max="5000" />
          </div>
          <div class="form-field">
            <label class="form-label">拦截系统</label>
            <select v-model="formData.interceptSystem" class="sc-select">
              <option v-for="s in interceptSystems" :key="s.value" :value="s.value">{{ s.label }}</option>
            </select>
          </div>
        </div>

        <div class="form-row">
          <div class="form-field">
            <label class="form-label">开始时间</label>
            <input v-model="formData.startTime" type="datetime-local" class="sc-input" />
          </div>
          <div class="form-field">
            <label class="form-label">能见度</label>
            <div class="radio-group">
              <label v-for="v in visibilityOptions" :key="v.value" class="radio-item">
                <input v-model="formData.visibility" type="radio" :value="v.value" />
                <span class="radio-dot"></span>
                {{ v.label }}
              </label>
            </div>
          </div>
        </div>

        <div class="form-row">
          <div class="form-field full">
            <label class="form-label">风速 (km/h): {{ formData.windSpeed }}</label>
            <input v-model.number="formData.windSpeed" type="range" min="0" max="100" class="sc-range" />
          </div>
        </div>

        <div class="form-row">
          <div class="form-field full">
            <label class="form-label">剧本描述</label>
            <textarea v-model="formData.description" class="sc-textarea" rows="3" placeholder="描述推演背景和假设条件..."></textarea>
          </div>
        </div>

        <div class="form-row">
          <div class="form-field">
            <label class="checkbox-item">
              <input v-model="formData.autoSave" type="checkbox" />
              <span class="checkbox-box"></span>
              自动保存推演数据
            </label>
          </div>
          <div class="form-field">
            <label class="checkbox-item">
              <input v-model="formData.showLog" type="checkbox" />
              <span class="checkbox-box"></span>
              显示详细日志
            </label>
          </div>
        </div>

        <div class="form-actions">
          <button type="submit" class="sc-btn sc-btn--primary">启动推演</button>
          <button type="button" class="sc-btn sc-btn--default">重置参数</button>
        </div>

        <div v-if="submitted" class="submit-msg">推演任务已提交，正在初始化...</div>
      </form>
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

.form-row { display: flex; gap: $spacing-base; margin-bottom: $spacing-sm; }
.form-field {
  flex: 1; min-width: 0;
  &.full { flex: 1 1 100%; }
}
.form-label {
  display: block; font-size: $font-size-xs; color: $color-text-tertiary;
  margin-bottom: $spacing-xs;
}

.sc-input, .sc-select {
  width: 100%; height: 36px; padding: 0 $spacing-sm;
  background: $color-bg-elevated; border: 1px solid $color-border-base;
  border-radius: $border-radius-base; color: $color-text-primary;
  font-size: $font-size-sm; font-family: inherit;
  &:focus { outline: none; border-color: $color-accent; box-shadow: $shadow-glow; }
}

.sc-select {
  appearance: none;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath d='M6 8L1 3h10z' fill='%238b9eb0'/%3E%3C/svg%3E");
  background-repeat: no-repeat; background-position: right 8px center;
  padding-right: 28px;
}

.sc-textarea {
  width: 100%; padding: $spacing-sm;
  background: $color-bg-elevated; border: 1px solid $color-border-base;
  border-radius: $border-radius-base; color: $color-text-primary;
  font-size: $font-size-sm; font-family: inherit; resize: vertical;
  &:focus { outline: none; border-color: $color-accent; box-shadow: $shadow-glow; }
}

.sc-range {
  width: 100%; height: 4px; -webkit-appearance: none; appearance: none;
  background: $color-border-base; border-radius: 2px; outline: none; margin-top: 8px;
  &::-webkit-slider-thumb {
    -webkit-appearance: none; width: 16px; height: 16px;
    background: $color-accent; border-radius: 50%; cursor: pointer;
  }
}

.radio-group { display: flex; gap: $spacing-sm; flex-wrap: wrap; }
.radio-item {
  display: flex; align-items: center; gap: $spacing-xs;
  font-size: $font-size-sm; color: $color-text-secondary; cursor: pointer;
  input { display: none; }
}
.radio-dot {
  width: 14px; height: 14px; border: 2px solid $color-border-base;
  border-radius: 50%; display: inline-block; position: relative;
  .radio-item input:checked + & { border-color: $color-accent;
    &::after { content: ''; position: absolute; inset: 2px;
      background: $color-accent; border-radius: 50%; }
  }
}

.checkbox-item {
  display: flex; align-items: center; gap: $spacing-xs;
  font-size: $font-size-sm; color: $color-text-secondary; cursor: pointer;
  input { display: none; }
}
.checkbox-box {
  width: 14px; height: 14px; border: 2px solid $color-border-base;
  border-radius: 3px; display: inline-block; position: relative;
  .checkbox-item input:checked + & { background: $color-accent; border-color: $color-accent;
    &::after { content: '✓'; position: absolute; inset: 0;
      display: flex; align-items: center; justify-content: center;
      font-size: 10px; color: $color-bg-base; }
  }
}

.form-actions { display: flex; gap: $spacing-sm; margin-top: $spacing-base; }

.sc-btn {
  display: inline-flex; align-items: center; justify-content: center;
  height: 36px; padding: 0 $spacing-lg; border-radius: $border-radius-base;
  font-size: $font-size-sm; font-weight: $font-weight-medium; cursor: pointer;
  font-family: inherit; transition: all $transition-fast;
  &--default { background: $color-bg-elevated; border: 1px solid $color-border-base; color: $color-text-primary;
    &:hover { border-color: $color-accent; }
  }
  &--primary { background: linear-gradient(135deg, $color-primary, $color-accent); border: none; color: $color-text-inverse; }
}

.submit-msg {
  margin-top: $spacing-sm; padding: $spacing-sm; background: rgba($color-success, 0.1);
  border: 1px solid rgba($color-success, 0.3); border-radius: $border-radius-base;
  color: $color-success; font-size: $font-size-sm;
  animation: fade-in 0.3s ease;
}
@keyframes fade-in { from { opacity: 0; } to { opacity: 1; } }
</style>
