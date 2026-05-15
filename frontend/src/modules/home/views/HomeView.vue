<script setup lang="ts">
// 首页
</script>

<template>
  <div class="home-page">
    <h2 class="page-title">首页</h2>
    <p class="page-desc">欢迎使用 V3 应用平台</p>
  </div>
</template>

<style scoped lang="scss">
@use '@/styles/variables' as *;

.home-page {
  padding: $spacing-lg;
}

.page-title {
  color: $color-accent;
  font-size: $font-size-xl;
}

.page-desc {
  margin-top: $spacing-sm;
  color: $color-text-secondary;
}
</style>
