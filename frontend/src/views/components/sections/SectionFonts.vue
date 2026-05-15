<script setup lang="ts">
</script>

<template>
  <section id="fonts" class="section">
    <h2 class="section-title">字体库 Fonts</h2>
    <p class="section-desc">项目使用的字体族集合，包括界面字体、数字显示字体和代码字体。</p>

    <div class="demo-block">
      <h3 class="demo-label">界面字体 — Microsoft YaHei / PingFang SC</h3>
      <div class="font-preview font-ui">
        <p class="font-title">V3 兵棋推演系统</p>
        <p class="font-body">当前中东战区态势总览：以军持续加沙地面行动，美军航母战斗群部署波斯湾，伊朗革命卫队在霍尔木兹海峡增兵。冲突等级: 高。</p>
        <p class="font-sizes">
          <span style="font-size: 12px">12px 极小</span>
          <span style="font-size: 13px">13px 小</span>
          <span style="font-size: 14px">14px 标准</span>
          <span style="font-size: 16px">16px 中</span>
          <span style="font-size: 18px">18px 大</span>
          <span style="font-size: 20px">20px 特大</span>
          <span style="font-size: 24px">24px 标题</span>
          <span style="font-size: 32px">32px 大标题</span>
        </p>
      </div>
    </div>

    <div class="demo-block">
      <h3 class="demo-label">数字显示字体 — Orbitron / DIN Alternate</h3>
      <div class="font-preview font-digital">
        <div class="digital-row">
          <div class="digital-card">
            <div class="digital-value">14:35:27</div>
            <div class="digital-label">系统时间</div>
          </div>
          <div class="digital-card">
            <div class="digital-value">055.2431</div>
            <div class="digital-label">纬度 N</div>
          </div>
          <div class="digital-card">
            <div class="digital-value">044.3687</div>
            <div class="digital-label">经度 E</div>
          </div>
          <div class="digital-card">
            <div class="digital-value">5,500 KM</div>
            <div class="digital-label">海拔</div>
          </div>
        </div>
        <div class="digital-row">
          <div class="digital-card danger">
            <div class="digital-value">17</div>
            <div class="digital-label">活跃威胁</div>
          </div>
          <div class="digital-card warning">
            <div class="digital-value">99%</div>
            <div class="digital-label">拦截成功率</div>
          </div>
          <div class="digital-card success">
            <div class="digital-value">45天</div>
            <div class="digital-label">弹药储备</div>
          </div>
          <div class="digital-card">
            <div class="digital-value">8</div>
            <div class="digital-label">在线用户</div>
          </div>
        </div>
      </div>
    </div>

    <div class="demo-block">
      <h3 class="demo-label">代码字体 — Fira Code / Consolas</h3>
      <div class="font-preview font-code">
        <pre class="code-block"><code>{
  "scenario": "剧本A: 全面升级",
  "missileCount": 1000,
  "interceptRate": 0.88,
  "status": "ACTIVE",
  "targets": ["Tel Aviv", "Haifa", "Dimona"]
}</code></pre>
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

.font-ui {
  font-family: 'Microsoft YaHei', 'PingFang SC', sans-serif;
  .font-title { font-size: $font-size-2xl; color: $color-accent; margin-bottom: $spacing-sm; }
  .font-body { color: $color-text-primary; font-size: $font-size-base; line-height: $line-height-relaxed; margin-bottom: $spacing-sm; }
  .font-sizes { display: flex; flex-wrap: wrap; gap: $spacing-sm; align-items: baseline; color: $color-text-secondary; }
}

.font-digital {
  .digital-row { display: flex; gap: $spacing-sm; margin-bottom: $spacing-sm; flex-wrap: wrap; }
}
.digital-card {
  flex: 1; min-width: 120px; padding: $spacing-sm $spacing-base;
  background: $color-bg-elevated; border: 1px solid $color-border-light;
  border-radius: $border-radius-base; text-align: center;
  &.danger { border-color: rgba($color-danger, 0.3); }
  &.warning { border-color: rgba($color-warning, 0.3); }
  &.success { border-color: rgba($color-success, 0.3); }
}
.digital-value {
  font-family: 'Orbitron', 'DIN Alternate', 'Courier New', monospace;
  font-size: $font-size-xl; color: $color-accent;
  .danger & { color: $color-danger; }
  .warning & { color: $color-warning; }
  .success & { color: $color-success; }
}
.digital-label {
  font-size: $font-size-xs; color: $color-text-tertiary; margin-top: $spacing-xs;
}

.font-code {
  .code-block {
    background: $color-bg-base; border: 1px solid $color-border-light;
    border-radius: $border-radius-base; padding: $spacing-base;
    font-family: 'Fira Code', 'Consolas', 'Monaco', monospace;
    font-size: $font-size-sm; color: $color-text-primary;
    line-height: $line-height-relaxed; overflow-x: auto;
  }
  code { font-family: inherit; }
}
</style>
