<script setup lang="ts">
import { ref } from 'vue'
import { useAuth } from '@/composables/useAuth'

const { login } = useAuth()

const form = ref({
  username: '',
  password: '',
})
const loading = ref(false)
const errorMsg = ref('')

async function handleLogin() {
  if (!form.value.username || !form.value.password) {
    errorMsg.value = '请输入用户名和密码'
    return
  }
  loading.value = true
  errorMsg.value = ''
  try {
    await login(form.value.username, form.value.password)
  } catch (e: unknown) {
    errorMsg.value = e instanceof Error ? e.message : '登录失败'
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div class="login-page">
    <div class="login-card">
      <h1 class="login-title">V3应用平台</h1>
      <form class="login-form" @submit.prevent="handleLogin">
        <div class="form-item">
          <input
            v-model="form.username"
            type="text"
            placeholder="用户名"
            class="form-input"
            autocomplete="username"
          />
        </div>
        <div class="form-item">
          <input
            v-model="form.password"
            type="password"
            placeholder="密码"
            class="form-input"
            autocomplete="current-password"
          />
        </div>
        <p v-if="errorMsg" class="form-error">{{ errorMsg }}</p>
        <button type="submit" class="login-btn" :disabled="loading">
          {{ loading ? '登录中...' : '登 录' }}
        </button>
      </form>
    </div>
  </div>
</template>

<style scoped lang="scss">
@use '@/styles/variables' as *;

.login-page {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100vw;
  height: 100vh;
  background: $color-bg-base;
}

.login-card {
  width: 400px;
  padding: $spacing-2xl;
  background: $color-bg-surface;
  border: 1px solid $color-border-base;
  border-radius: $border-radius-lg;
  box-shadow: $shadow-glow;
}

.login-title {
  text-align: center;
  margin-bottom: $spacing-xl;
  font-size: $font-size-2xl;
  color: $color-accent;
  text-shadow: 0 0 8px rgba(0, 212, 255, 0.5);
}

.form-item {
  margin-bottom: $spacing-base;
}

.form-input {
  width: 100%;
  height: 44px;
  padding: 0 $spacing-base;
  color: $color-text-primary;
  background: $color-bg-elevated;
  border: 1px solid $color-border-base;
  border-radius: $border-radius-base;
  font-size: $font-size-base;

  &::placeholder {
    color: $color-text-tertiary;
  }

  &:focus {
    border-color: $color-accent;
    box-shadow: 0 0 0 2px $color-accent-glow;
  }
}

.form-error {
  margin-bottom: $spacing-sm;
  font-size: $font-size-sm;
  color: $color-danger;
}

.login-btn {
  width: 100%;
  height: 44px;
  margin-top: $spacing-md;
  color: $color-text-inverse;
  background: linear-gradient(135deg, $color-primary, $color-accent);
  border: none;
  border-radius: $border-radius-base;
  font-size: $font-size-md;
  font-weight: $font-weight-medium;
  cursor: pointer;
  transition: opacity $transition-fast;

  &:hover {
    opacity: 0.9;
  }

  &:disabled {
    cursor: not-allowed;
    opacity: 0.6;
  }
}
</style>
