<template>
  <div class="error-page">
    <h1 class="error-code">404</h1>
    <p class="error-text">页面不存在</p>
    <router-link to="/" class="error-link">返回首页</router-link>
  </div>
</template>

<style scoped lang="scss">
@use '@/styles/variables' as *;

.error-page {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 100vh;
}

.error-code {
  font-size: 72px;
  color: $color-accent;
  text-shadow: 0 0 20px rgba(0, 212, 255, 0.5);
}

.error-text {
  margin-top: $spacing-base;
  color: $color-text-secondary;
  font-size: $font-size-lg;
}

.error-link {
  margin-top: $spacing-lg;
  color: $color-primary;
}
</style>
