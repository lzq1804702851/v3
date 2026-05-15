import { test, expect } from '@playwright/test'

test.describe('主布局页面', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/')
    await page.waitForLoadState('networkidle')
  })

  test('登录页面可访问', async ({ page }) => {
    await page.goto('/login')
    await page.waitForLoadState('networkidle')
    // 应该看到登录表单
    const form = page.locator('.login-form, .login-container, form')
    const hasLogin = await form.count() > 0 || await page.locator('input[type="password"]').count() > 0
    expect(hasLogin).toBeTruthy()
  })

  test('组件展示页面直接访问', async ({ page }) => {
    await page.goto('/components')
    await page.waitForLoadState('networkidle')
    await expect(page).toHaveTitle(/组件展示/)
    await expect(page.locator('.showcase')).toBeVisible()
  })

  test('404页面重定向到首页', async ({ page }) => {
    await page.goto('/nonexistent-page')
    await page.waitForLoadState('networkidle')
    expect(page.url()).toMatch(/\/$/)
  })
})
