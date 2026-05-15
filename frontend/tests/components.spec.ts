import { test, expect } from '@playwright/test'

test.describe('组件展示页面', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/components')
    await page.waitForLoadState('networkidle')
  })

  test('页面加载成功，显示标题', async ({ page }) => {
    await expect(page.locator('.header-title')).toHaveText('V3 组件展示')
    await expect(page.locator('.back-link')).toHaveText('返回主系统')
  })

  test('左侧导航包含所有14个分类', async ({ page }) => {
    const navItems = page.locator('.nav-item')
    await expect(navItems).toHaveCount(14)

    const expectedLabels = [
      '按钮', 'Tab栏', '右键菜单', '跑马灯', '时间选择器',
      '表格', '甘特图', '可折叠容器', '可缩放容器',
      '图标库', '字体库', '表单', '悬浮标牌', '提示牌',
    ]
    for (let i = 0; i < expectedLabels.length; i++) {
      await expect(navItems.nth(i)).toHaveText(expectedLabels[i])
    }
  })

  test('点击导航项高亮并滚动到对应区域', async ({ page }) => {
    const tableNav = page.locator('.nav-item').nth(5) // 表格
    await tableNav.click()
    await expect(tableNav).toHaveClass(/active/)

    const tableSection = page.locator('#table')
    await expect(tableSection).toBeVisible()
  })
})

test.describe('按钮展示区', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/components')
    await page.waitForLoadState('networkidle')
  })

  test('显示5种按钮类型', async ({ page }) => {
    const buttons = page.locator('#buttons .demo-row').first().locator('.sc-btn')
    await expect(buttons).toHaveCount(5)
    await expect(buttons.nth(0)).toHaveText('默认按钮')
    await expect(buttons.nth(1)).toHaveText('主要按钮')
    await expect(buttons.nth(2)).toHaveText('成功按钮')
    await expect(buttons.nth(3)).toHaveText('警告按钮')
    await expect(buttons.nth(4)).toHaveText('危险按钮')
  })

  test('点击加载按钮切换状态', async ({ page }) => {
    const loadBtn = page.locator('#buttons .sc-btn--primary').nth(1)
    await expect(loadBtn).toHaveText('点击加载')
    await loadBtn.click()
    await expect(loadBtn).toHaveText('加载中...')
    // 等待2秒后恢复
    await page.waitForTimeout(2100)
    await expect(loadBtn).toHaveText('点击加载')
  })
})

test.describe('表格展示区', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/components')
    await page.waitForLoadState('networkidle')
  })

  test('表格显示8条兵力数据', async ({ page }) => {
    const rows = page.locator('#table .sc-table tbody tr')
    await expect(rows).toHaveCount(8)
  })

  test('搜索功能过滤表格', async ({ page }) => {
    const search = page.locator('#table .table-search')
    await search.fill('航母')
    const rows = page.locator('#table .sc-table tbody tr')
    await expect(rows).toHaveCount(1)
    await expect(rows.first().locator('.td-name')).toHaveText('艾森豪威尔号航母')
  })

  test('点击列头排序', async ({ page }) => {
    const nameHeader = page.locator('#table .sc-table th').nth(1)
    await nameHeader.click()
    const firstRow = page.locator('#table .sc-table tbody tr').first()
    // 升序排序第一个应该是 EA-18G
    await expect(firstRow.locator('.td-name')).toHaveText('EA-18G咆哮者')
  })
})

test.describe('表单展示区', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/components')
    await page.waitForLoadState('networkidle')
    await page.locator('#form').scrollIntoViewIfNeeded()
  })

  test('表单字段可交互', async ({ page }) => {
    const nameInput = page.locator('#form .sc-input').first()
    await nameInput.fill('测试剧本')
    await expect(nameInput).toHaveValue('测试剧本')

    const select = page.locator('#form .sc-select').first()
    await select.selectOption('limited')
    await expect(select).toHaveValue('limited')
  })

  test('提交按钮显示成功消息', async ({ page }) => {
    await page.locator('#form .sc-btn--primary').click()
    const msg = page.locator('#form .submit-msg')
    await expect(msg).toHaveText('推演任务已提交，正在初始化...')
  })
})

test.describe('右键菜单', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/components')
    await page.waitForLoadState('networkidle')
  })

  test('右键点击显示菜单', async ({ page }) => {
    const area = page.locator('#context-menu .context-area')
    await area.click({ button: 'right' })
    const menu = page.locator('.sc-context-menu')
    await expect(menu).toBeVisible()
    await expect(menu.locator('.menu-item')).toHaveCount(7) // 不含分割线
  })

  test('点击菜单项执行操作', async ({ page }) => {
    const area = page.locator('#context-menu .context-area')
    await area.click({ button: 'right' })
    await page.locator('.sc-context-menu .menu-item').first().click()
    const log = page.locator('#context-menu .action-log')
    await expect(log).toContainText('执行: 查看详情')
  })
})

test.describe('折叠容器', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/components')
    await page.waitForLoadState('networkidle')
  })

  test('点击折叠面板展开/收起', async ({ page }) => {
    await page.locator('#collapsible').scrollIntoViewIfNeeded()
    // 默认 operation 是折叠的，点击展开
    const opHeader = page.locator('#collapsible .accordion-header').nth(2)
    await opHeader.click()
    const opBody = page.locator('#collapsible .accordion-body')
    // 应该有3个打开的
    await expect(opBody).toHaveCount(3)
  })
})
