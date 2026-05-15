// ============================================
// 应用全局状态 — 通用 Tab 框架
// ============================================

import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { mockTopNavItems, mockLeftTabConfigs, type LeftContentItem } from '@/config/mock-data'

/** 左侧 Tab 结构 */
export interface LeftTab {
  key: string
  title: string
}

/** 右侧 Tab 结构 */
export interface RightTab {
  key: string
  title: string
  closable: boolean
  /** 渲染组件标识 */
  component: string
  /** 任意附加数据，传给组件 */
  data?: Record<string, unknown>
}

export const useAppStore = defineStore('app', () => {
  // ======== 顶部导航（静态配置） ========
  const topNavLeft = computed(() => mockTopNavItems.filter((n) => n.position === 'left'))
  const topNavRight = computed(() => mockTopNavItems.filter((n) => n.position === 'right'))

  // ======== 左侧 Tab（累积添加，不替换） ========
  const leftTabs = ref<LeftTab[]>([])
  const activeLeftTab = ref('')

  // ======== 右侧 Tab（累积添加） ========
  const rightTabs = ref<RightTab[]>([])
  const activeRightTab = ref('')

  // ======== 悬浮面板 ========
  const floatingVisible = ref(false)
  const floatingTabs = ref<Array<{ key: string; title: string }>>([
    { key: 'float-log', title: '系统日志' },
    { key: 'float-output', title: '输出信息' },
    { key: 'float-debug', title: '调试面板' },
  ])
  const activeFloatingTab = ref('float-log')

  // ======== 当前右侧内容 ========
  const currentRightTab = computed(() =>
    rightTabs.value.find((t) => t.key === activeRightTab.value) ?? null,
  )

  // ======== 当前左侧Tab里的可点击项列表 ========
  const currentLeftItems = computed<LeftContentItem[]>(() => {
    if (!activeLeftTab.value) return []
    const config = mockLeftTabConfigs[activeLeftTab.value]
    return config?.items ?? []
  })

  // ======== 点击顶部按钮 → 往左侧新增一个 Tab ========
  function clickTopNav(key: string) {
    // 如果已经添加过，直接切换过去
    if (leftTabs.value.find((t) => t.key === key)) {
      activeLeftTab.value = key
      return
    }

    const config = mockLeftTabConfigs[key]
    if (!config) return

    leftTabs.value.push({ key: config.key, title: config.title })
    activeLeftTab.value = key
  }

  // ======== 切换左侧 Tab 标签（仅切换，不触发右侧） ========
  function clickLeftTab(key: string) {
    activeLeftTab.value = key
  }

  // ======== 关闭左侧 Tab ========
  function closeLeftTab(key: string) {
    const idx = leftTabs.value.findIndex((t) => t.key === key)
    if (idx > -1) {
      leftTabs.value.splice(idx, 1)
      // 同步移除该左侧Tab衍生的右侧Tab
      rightTabs.value = rightTabs.value.filter(
        (rt) => !rt.key.startsWith(key + '-'),
      )
      if (activeLeftTab.value === key) {
        activeLeftTab.value = leftTabs.value.length > 0
          ? leftTabs.value[Math.min(idx, leftTabs.value.length - 1)].key
          : ''
      }
      // 如果当前右侧Tab被移除了，切换到第一个
      if (activeRightTab.value && !rightTabs.value.find((t) => t.key === activeRightTab.value)) {
        activeRightTab.value = rightTabs.value.length > 0 ? rightTabs.value[0].key : ''
      }
    }
  }

  // ======== 左侧内容区里的项目被点击 → 往右侧新增一个 Tab ========
  function addRightTab(item: LeftContentItem) {
    if (rightTabs.value.find((t) => t.key === item.key)) {
      activeRightTab.value = item.key
      return
    }
    rightTabs.value.push({
      key: item.key,
      title: item.title,
      closable: true,
      component: item.component,
      data: { mockText: item.mockText },
    })
    activeRightTab.value = item.key
  }

  // ======== 切换右侧 Tab ========
  function clickRightTab(key: string) {
    activeRightTab.value = key
  }

  // ======== 关闭右侧 Tab ========
  function closeRightTab(key: string) {
    const idx = rightTabs.value.findIndex((t) => t.key === key)
    if (idx > -1) {
      rightTabs.value.splice(idx, 1)
      if (activeRightTab.value === key) {
        activeRightTab.value = rightTabs.value.length > 0
          ? rightTabs.value[Math.min(idx, rightTabs.value.length - 1)].key
          : ''
      }
    }
  }

  // ======== 悬浮面板 ========
  function toggleFloating() { floatingVisible.value = !floatingVisible.value }
  function showFloating() { floatingVisible.value = true }
  function hideFloating() { floatingVisible.value = false }
  function clickFloatingTab(key: string) { activeFloatingTab.value = key }

  return {
    topNavLeft, topNavRight,
    leftTabs, activeLeftTab,
    rightTabs, activeRightTab, currentRightTab,
    currentLeftItems,
    floatingVisible, floatingTabs, activeFloatingTab,
    clickTopNav,
    clickLeftTab, closeLeftTab,
    addRightTab,
    clickRightTab, closeRightTab,
    toggleFloating, showFloating, hideFloating, clickFloatingTab,
  }
})
