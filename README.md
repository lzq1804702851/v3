# V3 兵棋推演系统

> 科幻风格淡蓝色主题的兵棋推演系统，用于研究美伊以冲突态势。前端 Vue 3 + TypeScript + Vite + Mars3D，后端 NestJS + PostgreSQL。

---

## 目录

- [一、项目总览](#一项目总览)
- [二、技术栈](#二技术栈)
- [三、快速启动](#三快速启动)
- [四、项目目录结构](#四项目目录结构)
- [五、前端架构详解](#五前端架构详解)
  - [5.1 入口与引导流程](#51-入口与引导流程)
  - [5.2 全局样式体系](#52-全局样式体系)
  - [5.3 路由系统与守卫](#53-路由系统与守卫)
  - [5.4 状态管理 (Pinia)](#54-状态管理-pinia)
  - [5.5 HTTP 请求封装 (Axios)](#55-http-请求封装-axios)
  - [5.6 WebSocket 服务](#56-websocket-服务)
  - [5.7 布局框架](#57-布局框架)
  - [5.8 定制化组件库](#58-定制化组件库)
  - [5.9 业务模块](#59-业务模块)
  - [5.10 组合式函数 (Composables)](#510-组合式函数-composables)
  - [5.11 TypeScript 类型体系](#511-typescript-类型体系)
  - [5.12 多环境配置](#512-多环境配置)
- [六、后端架构详解](#六后端架构详解)
  - [6.1 入口与引导流程](#61-入口与引导流程)
  - [6.2 全局中间件链](#62-全局中间件链)
  - [6.3 数据库与 ORM](#63-数据库与-orm)
  - [6.4 数据库表结构](#64-数据库表结构)
  - [6.5 认证模块 (Auth)](#65-认证模块-auth)
  - [6.6 用户管理模块 (User)](#66-用户管理模块-user)
  - [6.7 WebSocket 网关](#67-websocket-网关)
  - [6.8 种子数据](#68-种子数据)
- [七、前后端交互关系](#七前后端交互关系)
  - [7.1 API 代理机制](#71-api-代理机制)
  - [7.2 登录认证完整流程](#72-登录认证完整流程)
  - [7.3 Token 自动刷新流程](#73-token-自动刷新流程)
  - [7.4 WebSocket 通信流程](#74-websocket-通信流程)
  - [7.5 API 接口清单](#75-api-接口清单)
- [八、配置参考](#八配置参考)
- [九、新增业务模块指南](#九新增业务模块指南)

---

## 一、项目总览

本项目是一个前后端分离的全栈 Web 应用平台，采用科幻风格淡蓝色深色主题。

**核心功能：**
- 兵棋推演系统 — 美伊以冲突模拟推演
- Mars3D + Cesium 三维地球背景（本地集成，含军事标注、打击路线、脉冲效果）
- 多层级布局框架（顶栏 / 左面板 / 右面板 / 底部控制台，各自拥有独立 Tab 页）
- 定制化科幻风格 UI 组件库（按钮 / Tab / 右键菜单 / 跑马灯 / 时间选择器 / 表格 / 甘特图 / 可折叠容器 / 可缩放容器 / 图标库 / 字体库 / 表单 / 悬浮标牌 / 提示牌）
- 组件展示页面（`/components` 路由，统一展示所有 UI 组件）
- 用户登录认证（JWT + 自动刷新 Token）
- WebSocket 实时通信（心跳 + 断线重连 + 消息分发）
- 用户管理 CRUD
- 操作日志记录（预留）
- 多环境配置（development / staging / production）

**默认登录账号：** `admin` / `admin123`

---

## 二、技术栈

### 前端

| 技术 | 版本 | 用途 |
|------|------|------|
| Vue 3 | 3.5.x | 前端框架（Composition API + `<script setup>`） |
| TypeScript | 6.0.x | 类型安全 |
| Vite | 8.x | 构建工具 |
| Vue Router | 4.x | 路由管理 + 导航守卫 |
| Pinia | 3.x | 状态管理 |
| Axios | 1.x | HTTP 请求 |
| SCSS (Sass) | 1.x | CSS 预处理器 |
| Iconify | 5.x | 图标库 |
| ESLint + Prettier | - | 代码规范 |

### 后端

| 技术 | 版本 | 用途 |
|------|------|------|
| NestJS | 11.x | 后端框架 |
| TypeORM | 0.3.x | ORM（PostgreSQL） |
| PostgreSQL | 18.x | 关系型数据库 |
| Passport + JWT | - | 认证策略 |
| Socket.IO | 4.x | WebSocket 服务 |
| bcryptjs | 3.x | 密码加密 |
| class-validator | 0.15.x | 请求参数校验 |

---

## 三、快速启动

### 前置条件

- Node.js >= 18
- PostgreSQL 已安装并运行（默认端口 5432）
- npm

### 步骤一：初始化数据库

```bash
# 连接 PostgreSQL 创建数据库
psql -U postgres -c "CREATE DATABASE v3 WITH ENCODING 'UTF8'"
```

数据库表和种子数据会在后端启动时由 TypeORM 自动创建（`DB_SYNCHRONIZE=true`），无需手动建表。

### 步骤二：配置后端环境变量

编辑 `backend/.env`，确认数据库连接信息：

```env
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=你的密码
DB_DATABASE=v3
```

### 步骤三：启动后端

```bash
cd backend
npm install
npm run start:dev
```

后端启动在 `http://localhost:3000`。首次启动时控制台会输出：

```
[Seed] 角色初始化完成
[Seed] 菜单初始化完成
[Seed] 管理员账号初始化完成 (admin / admin123)
[Server] 服务启动成功: http://localhost:3000
```

### 步骤四：启动前端

```bash
cd frontend
npm install
npm run dev
```

前端启动在 `http://localhost:5173`，浏览器自动打开。

### 步骤五：登录

访问 `http://localhost:5173/login`，使用 `admin` / `admin123` 登录。

---

## 四、项目目录结构

```
v3/                                    # 项目根目录
├── README.md                          # 本文件
├── frontend/                          # 前端项目（独立）
│   ├── package.json                   # 前端依赖和脚本
│   ├── vite.config.ts                 # Vite 配置（别名/SCSS注入/代理）
│   ├── tsconfig.json                  # TypeScript 主配置
│   ├── playwright.config.ts           # Playwright 测试配置
│   ├── eslint.config.js               # ESLint 配置
│   ├── .prettierrc                    # Prettier 配置
│   │
│   ├── public/                        # 静态资源
│   │   ├── lib/                       # 第三方库本地文件
│   │   │   ├── mars3d/                # Mars3D 库（本地集成）
│   │   │   │   ├── mars3d.js
│   │   │   │   └── mars3d.css
│   │   │   └── cesium/                # Cesium 库（本地集成）
│   │   │       ├── Cesium.js
│   │   │       ├── Widgets/
│   │   │       ├── Workers/
│   │   │       └── Assets/
│   │   └── favicon.svg
│   │
│   ├── environments/                  # 多环境变量文件
│   │   ├── .env                       # 通用变量
│   │   ├── .env.development           # 开发环境
│   │   ├── .env.staging               # 测试环境
│   │   └── .env.production            # 生产环境
│   │
│   ├── src/                           # 前端源代码
│   │   ├── main.ts                    # 应用入口
│   │   ├── App.vue                    # 根组件
│   │   ├── styles/                    # 全局样式体系
│   │   ├── router/                    # 路由系统
│   │   ├── stores/                    # Pinia 状态管理
│   │   ├── utils/                     # 工具函数
│   │   ├── composables/               # Vue 组合式函数
│   │   ├── components/                # 组件库
│   │   │   ├── common/                # 通用组件
│   │   │   ├── layout/                # 布局组件（含 CesiumBackground）
│   │   │   └── charts/                # 图表组件
│   │   ├── modules/                   # 业务模块
│   │   ├── views/                     # 全局页面
│   │   │   ├── components/            # 组件展示页面
│   │   │   │   ├── index.vue          # 展示页主框架
│   │   │   │   └── sections/          # 14个分类展示区
│   │   │   │       ├── SectionButtons.vue      # 按钮
│   │   │   │       ├── SectionTabs.vue         # Tab栏
│   │   │   │       ├── SectionContextMenu.vue  # 右键菜单
│   │   │   │       ├── SectionMarquee.vue      # 跑马灯
│   │   │   │       ├── SectionTimePicker.vue   # 时间选择器
│   │   │   │       ├── SectionTable.vue        # 表格
│   │   │   │       ├── SectionGantt.vue        # 甘特图
│   │   │   │       ├── SectionCollapsible.vue  # 可折叠容器
│   │   │   │       ├── SectionScalable.vue     # 可缩放容器
│   │   │   │       ├── SectionIcons.vue        # 图标库
│   │   │   │       ├── SectionFonts.vue        # 字体库
│   │   │   │       ├── SectionForm.vue         # 表单
│   │   │   │       ├── SectionBadge.vue        # 悬浮标牌
│   │   │   │       └── SectionTooltip.vue      # 提示牌
│   │   │   └── error/                # 错误页
│   │   ├── config/                    # 应用配置（含兵棋推演模拟数据）
│   │   ├── types/                     # TypeScript 类型
│   │   └── assets/                    # 静态资源
│   │
│   └── tests/                         # Playwright 测试
│       ├── components.spec.ts         # 组件展示页面测试
│       └── layout.spec.ts             # 布局路由测试
│
└── backend/                           # 后端项目（独立）
    ├── .env                           # 后端环境变量
    ├── .env.example                   # 环境变量模板
    ├── package.json                   # 后端依赖和脚本
    ├── nest-cli.json                  # NestJS CLI 配置
    ├── tsconfig.json                  # TypeScript 配置
    │
    └── src/
        ├── main.ts                    # 后端入口
        ├── app.module.ts              # 根模块
        ├── config/                    # 配置
        ├── common/                    # 通用层
        ├── database/                  # 数据库层
        ├── modules/                   # 业务模块
        └── websocket/                 # WebSocket
```

---

## 五、前端架构详解

### 5.1 入口与引导流程

**文件：** `src/main.ts`

启动顺序：
1. 创建 Vue 应用实例
2. 注册 Pinia（状态管理）
3. 注册 Vue Router（路由）
4. 导入全局样式 `styles/index.scss`
5. 挂载到 `#app`

```typescript
import { createApp } from 'vue'
import { createPinia } from 'pinia'
import router from './router'
import App from './App.vue'
import './styles/index.scss'

const app = createApp(App)
app.use(createPinia())
app.use(router)
app.mount('#app')
```

`App.vue` 只包含 `<router-view />`，所有页面通过路由渲染。

### 5.2 全局样式体系

**目录：** `src/styles/`

设计原则：所有视觉样式变量集中管理，任何组件直接使用 SCSS 变量即可保持风格统一。

#### 变量文件

| 文件 | 内容 | 关键变量 |
|------|------|---------|
| `_colors.scss` | 主题色/强调色/背景色/文字色/边框色/功能色 | `$color-primary: #409eff`, `$color-accent: #00d4ff`, `$color-bg-base: #0a1929` |
| `_typography.scss` | 字体族/字号/行高/字重 | `$font-family-base`, `$font-size-base: 14px` |
| `_spacing.scss` | 间距梯度（4px~64px） | `$spacing-xs` ~ `$spacing-3xl` |
| `_layout.scss` | 圆角/阴影/过渡/z-index/布局尺寸 | `$topbar-height: 56px`, `$sidenav-width: 220px` |

#### 自动注入机制

`vite.config.ts` 中配置了 SCSS `additionalData`：

```typescript
css: {
  preprocessorOptions: {
    scss: {
      additionalData: `@use "@/styles/variables" as *;\n`,
    },
  },
},
```

**效果：** 任何 `.vue` 文件的 `<style lang="scss">` 和独立的 `.scss` 文件中，可以直接使用所有变量（如 `$color-accent`、`$font-size-base`），无需手动 `@use`。

#### 基础样式

- `_reset.scss`：全局重置 + 自定义深色主题滚动条
- `_global.scss`：工具类（`.flex-center`、`.ellipsis`、`.text-glow` 等）

### 5.3 路由系统与守卫

**路由定义：** `src/router/index.ts`

```typescript
const constantRoutes = [
  { path: '/login', component: LoginView },          // 登录页（白名单）
  { path: '/', component: Layout },                  // 主布局（Mars3D背景）
  { path: '/components', component: ComponentsShowcase }, // 组件展示（白名单）
  { path: '/:pathMatch(.*)*', redirect: '/' }        // 兜底重定向
]
```

**路由守卫：** `src/router/guards/index.ts`

| 行为 | 规则 |
|------|------|
| 白名单页面（`/login`, `/components`, `/error/404`, `/error/403`） | 直接放行，无需 Token |
| 已登录用户访问 `/login` | 自动重定向到 `/` |
| 无 Token 访问受保护页面 | 重定向到 `/login?redirect=原路径` |
| 路由切换后 | 自动设置 `document.title` 为路由 `meta.title` |

**新增页面的方式：**

1. 在 `src/router/index.ts` 的 Layout `children` 中添加路由
2. 页面组件放在 `src/modules/` 对应模块下

### 5.4 状态管理 (Pinia)

**目录：** `src/stores/`

#### app Store — `stores/app/index.ts`

管理全局布局状态（顶部导航 + 左右面板 Tab + 底部悬浮面板）：

| 状态 | 类型 | 说明 |
|------|------|------|
| `topNavLeft` | Computed | 左侧顶部导航项 |
| `topNavRight` | Computed | 右侧顶部导航项 |
| `leftTabs` | Ref\<LeftTab[]\> | 左侧面板已打开的 Tab 列表 |
| `activeLeftTab` | Ref\<string\> | 当前激活的左侧 Tab key |
| `rightTabs` | Ref\<RightTab[]\> | 右侧面板已打开的 Tab 列表 |
| `activeRightTab` | Ref\<string\> | 当前激活的右侧 Tab key |
| `currentRightTab` | Computed | 当前右侧 Tab 完整数据 |
| `currentLeftItems` | Computed | 当前左侧 Tab 下的可点击项列表 |
| `floatingVisible` | Ref\<boolean\> | 底部悬浮面板是否可见 |
| `floatingTabs` | Ref | 悬浮面板 Tab 列表 |
| `activeFloatingTab` | Ref\<string\> | 悬浮面板当前 Tab |

| 方法 | 说明 |
|------|------|
| `clickTopNav(key)` | 点击顶部导航 → 左侧新增 Tab |
| `clickLeftTab(key)` / `closeLeftTab(key)` | 切换/关闭左侧 Tab |
| `addRightTab(item)` | 左侧内容项点击 → 右侧新增 Tab |
| `clickRightTab(key)` / `closeRightTab(key)` | 切换/关闭右侧 Tab |
| `toggleFloating()` / `showFloating()` / `hideFloating()` | 控制底部悬浮面板 |
| `clickFloatingTab(key)` | 切换悬浮面板 Tab |

#### user Store — `stores/user/index.ts`

管理用户认证状态：

| 状态 | 类型 | 说明 |
|------|------|------|
| `token` | string \| null | JWT Token |
| `userInfo` | UserInfo \| null | 用户信息对象 |
| `isLoggedIn` | boolean | 是否已登录 |

| 方法 | 说明 | 后端接口 |
|------|------|---------|
| `login({ username, password })` | 登录并存储凭证 | `POST /api/auth/login` |
| `logout()` | 清除所有认证数据并跳转登录页 | 无（本地操作） |
| `fetchUserInfo()` | 从后端刷新用户信息 | `POST /api/auth/userinfo` |

### 5.5 HTTP 请求封装 (Axios)

**文件：** `src/utils/request/index.ts`

#### 实例配置

```typescript
baseURL: import.meta.env.VITE_APP_BASE_API  // 开发环境为 /api
timeout: 15000
headers: { 'Content-Type': 'application/json' }
```

#### 请求拦截器

- 自动在每个请求的 `Authorization` 头中添加 `Bearer {token}`

#### 响应拦截器

- **成功（code 200/0）：** 直接返回 `data` 字段，省去调用方解包
- **401（Token 过期）：** 自动触发 Token 刷新流程，刷新成功后重试原请求；刷新失败则清除凭证跳转登录页
- **其他错误：** 返回中文错误信息（400/403/404/500 各有对应提示）

#### 导出方法

```typescript
import { get, post, put, del } from '@/utils/request'

// 使用示例
const users = await get<UserInfo[]>('/user')
const result = await post<LoginResult>('/auth/login', { username, password })
await put('/user/1', { nickname: '新名称' })
await del('/user/2')
```

### 5.6 WebSocket 服务

#### 底层封装 — `src/utils/websocket/index.ts`

`WebSocketClient` 类提供完整的 WebSocket 客户端能力：

| 功能 | 说明 |
|------|------|
| 自动连接 | `connect()` 建立连接 |
| 心跳检测 | 默认每 30s 发送 `{ type: 'ping' }`，收到 `{ type: 'pong' }` 响应 |
| 断线重连 | 默认最多重连 5 次，间隔 3s |
| 消息分发 | 支持按 `type` 字段注册监听器，消息自动分发到对应处理器 |
| JSON 序列化 | 发送时自动 JSON.stringify，接收时自动 JSON.parse |

```typescript
// 创建实例
const ws = new WebSocketClient({
  url: 'ws://localhost:5173/ws',
  onMessage: (data) => console.log('收到消息:', data),
})

// 按类型监听
ws.on('notification', (data) => { /* 处理通知 */ })
ws.on('update', (data) => { /* 处理更新 */ })

// 发送消息
ws.send({ type: 'chat', data: '你好' })
```

#### Composable — `src/composables/useWebSocket/index.ts`

提供 Vue 组件中使用的组合式函数：

```typescript
const { connected, connect, send, on, off, disconnect } = useWebSocket()

onMounted(() => {
  connect()  // 默认使用环境变量中的 WS 地址
  on('notification', (data) => { /* ... */ })
})
```

组件卸载时自动断开连接。

### 5.7 布局框架

**文件：** `src/components/layout/index.vue`

双层布局：底层为 Cesium 三维地球全屏背景，上层为半透明 UI 面板覆盖层。

```
┌──────────────────────────────────────────────────────┐
│  TopBar（56px 固定高度）                                │
│  [左4导航按钮]  兵棋推演系统  [右4导航按钮]  [控制台]    │
├───────────┬────────────────────────────┬─────────────┤
│ LeftPanel │     Cesium 3D 地球背景      │ RightPanel  │
│ (280px)   │     （中央透明区可见地图）    │ (360px)     │
│ [标签列]  │                             │ [内容]      │
│ [内容列]  │                             │ [标签列]    │
│           │                             │             │
├───────────┴────────────────────────────┴─────────────┤
│  FloatingPanel（底部悬浮，可拖拽高度，独立 Tab 页）       │
│  [系统日志] [输出信息] [调试面板]                   [x]  │
└──────────────────────────────────────────────────────┘
```

| 组件 | 文件 | 功能 |
|------|------|------|
| `CesiumBackground` | `layout/CesiumBackground/index.vue` | Mars3D + Cesium 三维地球（军事标注+脉冲+打击路线+自转） |
| `TopBar` | `layout/TopBar/index.vue` | 标题 + 左右导航按钮 + 控制台按钮 |
| `LeftPanel` | `layout/LeftPanel/index.vue` | 标签列 + 内容列（点击顶部导航动态添加 Tab） |
| `RightPanel` | `layout/RightPanel/index.vue` | 内容区 + 标签列（左侧点击项动态添加 Tab） |
| `FloatingPanel` | `layout/FloatingPanel/index.vue` | 底部可拖拽悬浮面板，3个内置 Tab |

**交互行为：**
- 点击顶栏按钮 → 左侧面板新增一个 Tab（已存在则切换）
- 左侧内容项点击 → 右侧面板新增一个 Tab 显示详情
- Tab 的 `x` 按钮 → 关闭该 Tab（联动清理关联 Tab）
- 控制台按钮 → 显示/隐藏底部悬浮面板
- 悬浮面板拖拽手柄 → 上下拖拽调整高度（120px ~ 500px）
- 左右面板无 Tab 时宽度为 0，有 Tab 时自动展开

### 5.8 定制化组件库

**目录：** `src/components/common/`

所有组件统一以 `Sc` 前缀命名，使用统一的科幻淡蓝色主题。

#### ScButton — `Button/index.vue`

| Props | 类型 | 默认值 | 说明 |
|-------|------|--------|------|
| `type` | `'primary' \| 'success' \| 'warning' \| 'danger' \| 'default'` | `'default'` | 按钮类型 |
| `size` | `'small' \| 'medium' \| 'large'` | `'medium'` | 按钮尺寸 |
| `disabled` | `boolean` | `false` | 是否禁用 |
| `loading` | `boolean` | `false` | 加载状态 |

```vue
<ScButton type="primary" @click="handleSave">保存</ScButton>
<ScButton type="danger" size="small" :loading="deleting">删除</ScButton>
```

#### ScTab — `Tab/index.vue`

| Props | 类型 | 说明 |
|-------|------|------|
| `tabs` | `Array<{ key: string, label: string }>` | Tab 项列表 |
| `modelValue` | `string` | 当前激活的 Tab key（支持 v-model） |

```vue
<ScTab v-model="activeKey" :tabs="[{ key: 'a', label: '标签A' }, { key: 'b', label: '标签B' }]">
  <template #default="{ activeKey }">
    <div v-if="activeKey === 'a'">内容A</div>
    <div v-if="activeKey === 'b'">内容B</div>
  </template>
</ScTab>
```

#### ScAccordion — `Accordion/index.vue`

| Props | 类型 | 说明 |
|-------|------|------|
| `items` | `Array<{ key: string, title: string, defaultOpen?: boolean }>` | 手风琴项列表 |

```vue
<ScAccordion :items="[{ key: 'info', title: '基本信息', defaultOpen: true }, { key: 'detail', title: '详细信息' }]">
  <template #info>基本信息内容</template>
  <template #detail>详细信息内容</template>
</ScAccordion>
```

#### ScContentBox — `ContentBox/index.vue`

| Props | 类型 | 默认值 | 说明 |
|-------|------|--------|------|
| `title` | `string` | `''` | 标题 |
| `bordered` | `boolean` | `true` | 是否显示边框 |
| `shadow` | `boolean` | `false` | 是否显示发光阴影 |

```vue
<ScContentBox title="设备列表" shadow>
  <template #header-extra><ScButton size="small">刷新</ScButton></template>
  内容区域
</ScContentBox>
```

#### ScFloatingPanel — `FloatingPanel/index.vue`

| Props | 类型 | 默认值 | 说明 |
|-------|------|--------|------|
| `visible` | `boolean` | `false` | 是否显示（支持 v-model） |
| `position` | `'bottom-left' \| 'bottom-right'` | `'bottom-right'` | 位置 |

```vue
<ScFloatingPanel v-model:visible="showPanel" position="bottom-right">
  <template #header><span>通知</span></template>
  面板内容
</ScFloatingPanel>
```

#### 图表组件（占位）

| 组件 | 文件 | 说明 |
|------|------|------|
| `FlowChart` | `charts/FlowChart/index.vue` | 流程图占位，待集成 `@logicflow/core` |
| `TopologyChart` | `charts/TopologyChart/index.vue` | 拓扑图占位，待集成 `@antv/g6` |

**导入方式：**

```typescript
// 通用组件
import { ScButton, ScTab, ScAccordion, ScContentBox, ScFloatingPanel } from '@/components/common'
// 图表组件
import { FlowChart, TopologyChart } from '@/components/charts'
```

### 5.9 业务模块

**目录：** `src/modules/`

每个业务模块是自包含的，拥有独立的 api / components / stores / views / types / router.ts。

#### auth 模块

| 文件 | 说明 |
|------|------|
| `api/index.ts` | `loginApi()`、`getUserInfoApi()`、`refreshTokenApi()` |
| `views/LoginView.vue` | 登录页面（用户名 + 密码 + 错误提示） |
| `types/index.ts` | `LoginForm`、`LoginRules` 类型 |

#### home 模块

| 文件 | 说明 |
|------|------|
| `views/HomeView.vue` | 首页（欢迎文字，后续可扩展） |

### 5.10 组合式函数 (Composables)

**目录：** `src/composables/`

| 函数 | 文件 | 说明 |
|------|------|------|
| `useAuth()` | `useAuth/index.ts` | 封装登录/登出逻辑，自动处理跳转 |
| `useWebSocket()` | `useWebSocket/index.ts` | 在组件中管理 WebSocket 连接生命周期 |
| `useTheme()` | `useTheme/index.ts` | 主题切换（预留，默认深色） |

### 5.11 TypeScript 类型体系

**目录：** `src/types/`

| 文件 | 内容 |
|------|------|
| `api/index.ts` | `ApiResponse<T>` 后端统一响应结构；`PageParams` / `PageResult<T>` 分页；`LoginParams` / `LoginResult` / `UserInfo` 认证相关 |
| `global/index.ts` | `RecordType<T>` 键值对；`Optional<T,K>` 可选属性；`DeepPartial<T>` 深层 Partial；`Fn<T>` 函数类型 |
| `env/index.ts` | `ViteEnv` 环境变量接口 |

### 5.12 多环境配置

**目录：** `environments/`

| 文件 | 加载时机 | 关键变量 |
|------|---------|---------|
| `.env` | 始终加载 | `VITE_APP_TITLE` |
| `.env.development` | `npm run dev` | `VITE_APP_BASE_API=/api`, `VITE_APP_WS_URL=ws://localhost:5173/ws` |
| `.env.staging` | `npm run dev:staging` | 指向测试服务器地址 |
| `.env.production` | `npm run build:prod` | 指向生产服务器地址 |

**npm 脚本：**

| 命令 | 说明 |
|------|------|
| `npm run dev` | 开发环境启动 |
| `npm run dev:staging` | 测试环境启动 |
| `npm run build` | 生产环境构建 |
| `npm run build:staging` | 测试环境构建 |
| `npm run lint` | ESLint 检查并修复 |
| `npm run format` | Prettier 格式化 |

---

## 六、后端架构详解

### 6.1 入口与引导流程

**文件：** `backend/src/main.ts`

启动顺序：
1. 创建 NestJS 应用
2. 读取 `.env` 配置获取端口号（默认 3000）
3. 设置全局路由前缀 `api`（所有接口变为 `/api/xxx`）
4. 启用 CORS（允许跨域）
5. 注册全局 ValidationPipe（自动校验请求参数）
6. 注册全局 TransformInterceptor（统一响应格式为 `{ code, data, message }`）
7. 注册全局 AllExceptionsFilter（统一异常响应格式）
8. 监听端口

### 6.2 全局中间件链

请求处理流水线：

```
客户端请求
  → CORS 检查
  → ValidationPipe（参数校验，失败直接返回 400）
  → Controller 方法
  → Service 业务逻辑
  → TransformInterceptor（包装为 { code: 200, data, message: "success" }）
  → 返回客户端

异常情况：
  → AllExceptionsFilter（捕获异常，包装为 { code: 4xx/5xx, data: null, message: "错误描述" }）
```

### 6.3 数据库与 ORM

**配置文件：** `backend/src/config/database.config.ts`

使用 TypeORM 连接 PostgreSQL：

- `synchronize: true`：自动同步实体定义到数据库表（开发阶段，生产环境应设为 false 并使用 migration）
- 实体文件位置：`src/database/entities/*.entity.ts`
- 表名规则：`sys_` 前缀（如 `sys_users`、`sys_roles`）

### 6.4 数据库表结构

#### sys_users — 用户表

| 列名 | 类型 | 说明 |
|------|------|------|
| id | SERIAL (PK) | 主键 |
| username | VARCHAR(50) | 用户名（唯一） |
| password_hash | VARCHAR(200) | bcrypt 加密后的密码 |
| nickname | VARCHAR(50) | 昵称 |
| avatar | VARCHAR(200) | 头像 URL |
| active | BOOLEAN | 是否启用（默认 true） |
| created_at | TIMESTAMP | 创建时间 |
| updated_at | TIMESTAMP | 更新时间 |

**关联：** 通过 `sys_user_roles` 中间表多对多关联 `sys_roles`

#### sys_roles — 角色表

| 列名 | 类型 | 说明 |
|------|------|------|
| id | SERIAL (PK) | 主键 |
| code | VARCHAR(50) | 角色编码（唯一，如 `admin`、`user`） |
| name | VARCHAR(50) | 角色名称 |
| description | TEXT | 描述 |
| created_at | TIMESTAMP | 创建时间 |
| updated_at | TIMESTAMP | 更新时间 |

**关联：** 多对多关联 `sys_users`（通过 `sys_user_roles`）和 `sys_menus`

#### sys_menus — 菜单表

| 列名 | 类型 | 说明 |
|------|------|------|
| id | SERIAL (PK) | 主键 |
| name | VARCHAR(50) | 菜单名称 |
| path | VARCHAR(100) | 前端路由路径 |
| icon | VARCHAR(50) | 图标标识 |
| sort_order | INTEGER | 排序号 |
| visible | BOOLEAN | 是否可见 |
| parentId | INTEGER | 父菜单 ID（自关联，支持树形结构） |
| created_at | TIMESTAMP | 创建时间 |
| updated_at | TIMESTAMP | 更新时间 |

#### sys_user_roles — 用户角色关联表

| 列名 | 类型 | 说明 |
|------|------|------|
| user_id | INTEGER | 用户 ID（FK → sys_users） |
| role_id | INTEGER | 角色 ID（FK → sys_roles） |

#### sys_logs — 操作日志表

| 列名 | 类型 | 说明 |
|------|------|------|
| id | SERIAL (PK) | 主键 |
| user_id | INTEGER | 操作用户 ID |
| username | VARCHAR(50) | 用户名 |
| action | VARCHAR(20) | 操作类型 |
| description | VARCHAR(200) | 操作描述 |
| ip | VARCHAR(50) | IP 地址 |
| created_at | TIMESTAMP | 创建时间 |

### 6.5 认证模块 (Auth)

**目录：** `backend/src/modules/auth/`

#### 控制器路由

所有路由前缀为 `/api/auth`。

| 方法 | 路径 | 认证 | 请求体 | 响应 data | 说明 |
|------|------|------|--------|-----------|------|
| POST | `/api/auth/login` | 无 | `{ username, password }` | `{ token, refreshToken, expiresIn, userInfo }` | 登录 |
| POST | `/api/auth/refresh` | 无 | `{ refreshToken }` | `{ token, refreshToken, expiresIn }` | 刷新 Token |
| POST | `/api/auth/userinfo` | JWT | 无 | `{ id, username, nickname, avatar, roles }` | 获取当前用户信息 |

#### 服务逻辑

**登录流程：**
1. 根据用户名查找用户（关联 roles）
2. 校验用户是否存在且 active
3. bcrypt 比对密码
4. 生成 JWT Token（默认 2h 过期）
5. 生成 RefreshToken（默认 7d 过期，使用独立密钥）
6. 返回 Token + RefreshToken + 用户信息

**刷新 Token 流程：**
1. 用 RefreshToken 密钥验证 refreshToken
2. 从 payload 中取出 userId 查找用户
3. 生成新的 Token 和 RefreshToken 对
4. 返回新 Token 对

**JWT 策略：**
- 从 `Authorization: Bearer xxx` 头中提取 Token
- 使用 `JWT_SECRET` 密钥验证
- 验证通过后将 `{ id, username }` 注入到 `req.user`

#### DTO 校验

```typescript
// LoginDto
@IsString() @IsNotEmpty() username: string
@IsString() @IsNotEmpty() @MinLength(6) password: string

// RefreshTokenDto
@IsString() @IsNotEmpty() refreshToken: string
```

### 6.6 用户管理模块 (User)

**目录：** `backend/src/modules/user/`

所有路由需要 JWT 认证，前缀为 `/api/user`。

| 方法 | 路径 | 请求体 | 响应 data | 说明 |
|------|------|--------|-----------|------|
| GET | `/api/user` | 无 | UserEntity[] | 获取所有用户列表 |
| GET | `/api/user/:id` | 无 | UserEntity | 获取单个用户详情 |
| POST | `/api/user` | `{ username, password, nickname? }` | UserEntity | 创建用户（密码自动 bcrypt 加密） |
| PUT | `/api/user/:id` | `{ nickname?, avatar?, active? }` | UserEntity | 更新用户信息 |
| DELETE | `/api/user/:id` | 无 | void | 删除用户 |

### 6.7 WebSocket 网关

**文件：** `backend/src/websocket/websocket.gateway.ts`

- 命名空间：`/ws`
- CORS：允许所有来源
- 协议：Socket.IO

| 事件 | 方向 | 数据 | 说明 |
|------|------|------|------|
| `connection` | 服务端感知 | Socket ID | 客户端连接时触发，记录在线数 |
| `disconnect` | 服务端感知 | Socket ID | 客户端断开时触发 |
| `ping` | 客户端发送 | 无 | 心跳请求 |
| `message` (pong) | 服务端回复 | `{ type: 'pong', timestamp }` | 心跳响应 |
| `message` | 客户端发送 | 任意 JSON | 业务消息，广播给所有在线客户端 |
| `message` (broadcast) | 服务端广播 | `{ type: 'broadcast', data, from }` | 广播消息 |

### 6.8 种子数据

**文件：** `backend/src/database/seeds/initial.seed.ts`

实现了 `OnModuleInit` 接口，后端启动时自动执行。

| 数据 | 初始值 | 条件 |
|------|--------|------|
| 角色 | `admin`（超级管理员）、`user`（普通用户） | 仅在 `sys_roles` 为空时插入 |
| 菜单 | 首页、监控中心、拓扑管理、流程管理、系统设置 | 仅在 `sys_menus` 为空时插入 |
| 管理员账号 | `admin` / `admin123`（bcrypt加密），关联 admin 角色 | 仅在不存在 `admin` 用户时插入 |

---

## 七、前后端交互关系

### 7.1 API 代理机制

开发环境下，前端 Vite 开发服务器配置了代理（`vite.config.ts`）：

```
浏览器请求 http://localhost:5173/api/auth/login
  → Vite 代理转发到 http://localhost:3000/api/auth/login
  → NestJS 处理（全局前缀 api + 路由 auth/login）
  → 返回响应给浏览器
```

WebSocket 代理：

```
浏览器连接 ws://localhost:5173/ws
  → Vite 代理转发到 ws://localhost:3000/ws
  → Socket.IO 网关处理
```

**注意：** 代理仅在开发环境生效。生产环境需要通过 Nginx 等反向代理配置。

### 7.2 登录认证完整流程

```
1. 用户在浏览器输入 admin / admin123
2. 前端 LoginView.vue 调用 useAuth().login()
3. useAuth() 调用 userStore.login()
4. userStore 调用 post('/auth/login', { username, password })
5. Axios 请求拦截器添加 Authorization 头（首次为空，不影响登录）
6. 请求通过 Vite 代理 → 后端 POST /api/auth/login
7. 后端 AuthService.login()：
   a. 查找用户、校验密码
   b. 生成 JWT Token（2h）和 RefreshToken（7d）
   c. 返回 { token, refreshToken, expiresIn, userInfo }
8. 后端 TransformInterceptor 包装为 { code: 200, data: {...}, message: "success" }
9. 前端 Axios 响应拦截器解包 data，返回给 userStore
10. userStore 存储：
    - token → localStorage['access_token']
    - refreshToken → localStorage['refresh_token']
    - userInfo → localStorage['user_info']
11. useAuth() 跳转到 redirect 参数指定的页面（默认 /）
12. 路由守卫检测到 Token 存在，放行
13. Layout 组件渲染，显示主界面
```

### 7.3 Token 自动刷新流程

```
1. 用户操作触发 API 请求
2. Axios 请求拦截器自动添加 Authorization: Bearer {token}
3. 后端 JWT 策略验证 Token
4. 如果 Token 过期，后端返回 401
5. 前端 Axios 响应拦截器捕获 401：
   a. 检查是否正在刷新（isRefreshing 标志）
   b. 如果未在刷新：
      - 用 localStorage 中的 refreshToken 调用 POST /api/auth/refresh
      - 成功：更新 localStorage 中的 token，重试所有排队的请求
      - 失败：清除所有凭证，跳转到 /login
   c. 如果正在刷新：
      - 将请求加入等待队列，刷新成功后自动重试
6. 原始请求重试成功，用户无感知
```

### 7.4 WebSocket 通信流程

```
前端组件                          后端网关
   │                                │
   │── connect() ──────────────────→│  connection 事件
   │                                │  记录 socketId
   │                                │
   │← { type: 'pong', timestamp } ─│  (每30s心跳)
   │── { type: 'ping' } ──────────→│
   │                                │
   │── { type: 'chat', data } ────→│  handleMessage
   │                                │  广播给所有客户端
   │← { type: 'broadcast', data } ─│
   │                                │
   │  断线自动重连(最多5次,间隔3s)    │
   │── connect() ──────────────────→│
   │                                │
   │  组件卸载                       │
   │── disconnect() ──────────────→│  disconnect 事件
```

### 7.5 API 接口清单

所有接口返回格式：`{ code: number, data: T, message: string }`

| 方法 | 路径 | 认证 | 请求体 | 响应 data 字段 |
|------|------|------|--------|---------------|
| POST | `/api/auth/login` | 否 | `{ username, password }` | `{ token, refreshToken, expiresIn, userInfo }` |
| POST | `/api/auth/refresh` | 否 | `{ refreshToken }` | `{ token, refreshToken, expiresIn }` |
| POST | `/api/auth/userinfo` | JWT | 无 | `{ id, username, nickname, avatar, roles }` |
| GET | `/api/user` | JWT | 无 | `[{ id, username, nickname, ... }]` |
| GET | `/api/user/:id` | JWT | 无 | `{ id, username, nickname, ... }` |
| POST | `/api/user` | JWT | `{ username, password, nickname? }` | `{ id, username, ... }` |
| PUT | `/api/user/:id` | JWT | `{ nickname?, avatar?, active? }` | `{ id, username, ... }` |
| DELETE | `/api/user/:id` | JWT | 无 | void |

---

## 八、配置参考

### 前端环境变量

| 变量 | development | staging | production |
|------|-------------|---------|------------|
| `VITE_APP_ENV` | development | staging | production |
| `VITE_APP_TITLE` | V3应用平台 | V3应用平台 | V3应用平台 |
| `VITE_APP_BASE_API` | /api | /api | /api |
| `VITE_APP_BASE_URL` | http://localhost:5173 | https://staging.example.com | https://www.example.com |
| `VITE_APP_WS_URL` | ws://localhost:5173/ws | wss://staging.example.com/ws | wss://www.example.com/ws |

### 后端环境变量 (`backend/.env`)

| 变量 | 默认值 | 说明 |
|------|--------|------|
| `DB_HOST` | localhost | PostgreSQL 主机 |
| `DB_PORT` | 5432 | PostgreSQL 端口 |
| `DB_USERNAME` | postgres | 数据库用户名 |
| `DB_PASSWORD` | 123456 | 数据库密码 |
| `DB_DATABASE` | v3 | 数据库名 |
| `DB_SYNCHRONIZE` | true | 是否自动同步表结构（生产环境建议 false） |
| `JWT_SECRET` | v3-jwt-secret-key... | JWT Token 密钥 |
| `JWT_EXPIRES_IN` | 2h | Token 过期时间 |
| `JWT_REFRESH_SECRET` | v3-refresh-secret-key... | RefreshToken 密钥 |
| `JWT_REFRESH_EXPIRES_IN` | 7d | RefreshToken 过期时间 |
| `APP_PORT` | 3000 | 服务端口 |

### Vite 关键配置

| 配置项 | 值 | 说明 |
|--------|-----|------|
| `resolve.alias` | `@` → `src/` | 路径别名，`@/` 等同于 `src/` |
| `css.scss.additionalData` | `@use "@/styles/variables" as *` | SCSS 变量全局自动注入 |
| `server.proxy./api` | → `http://localhost:3000` | API 请求代理到后端 |
| `server.proxy./ws` | → `ws://localhost:3000` | WebSocket 代理到后端 |
| `envDir` | `environments/` | 环境变量文件目录 |

---

## 九、新增业务模块指南

### 前端新增模块

以新增「设备管理」模块为例：

```
1. 创建目录结构
   src/modules/device/
   ├── api/index.ts          # API 调用函数
   ├── components/            # 模块专属组件
   ├── stores/index.ts        # 模块专属 Pinia Store（可选）
   ├── views/DeviceView.vue   # 页面组件
   ├── types/index.ts         # 模块类型定义
   └── router.ts              # 模块路由

2. 定义路由 (router.ts)
   import type { RouteRecordRaw } from 'vue-router'
   const deviceRoutes: RouteRecordRaw[] = [
     { path: '/device', name: 'Device', component: () => import('./views/DeviceView.vue'), meta: { title: '设备管理' } }
   ]
   export default deviceRoutes

3. 注册路由 (router/index.ts)
   在 Layout 的 children 数组中添加：
   { path: 'device', name: 'Device', component: () => import('@/modules/device/views/DeviceView.vue'), meta: { title: '设备管理' } }

4. 添加侧边栏导航 (components/layout/SideNav/index.vue)
   在 navItems 数组中添加：
   { key: 'device', title: '设备管理', icon: 'mdi:devices', path: '/device' }
```

### 后端新增模块

以新增「设备管理」模块为例：

```
1. 创建目录结构
   backend/src/modules/device/
   ├── device.module.ts
   ├── device.controller.ts
   ├── device.service.ts
   └── dto/
       └── device.dto.ts

2. 创建实体 (database/entities/device.entity.ts)
   参考现有 UserEntity 的写法

3. 在 entities/index.ts 中导出新实体

4. 在 app.module.ts 中：
   - TypeOrmModule.forFeature 添加新实体
   - imports 添加新模块
```

---

## 十、组件展示系统

访问 `/components` 路由可查看项目所有 UI 组件的实时展示，无需登录即可访问。

### 展示分类

| 分类 | 文件 | 说明 |
|------|------|------|
| 按钮 | `SectionButtons.vue` | 5种类型、3种尺寸、加载状态、发光效果 |
| Tab栏 | `SectionTabs.vue` | 基础/紧凑/发光指示器三种风格 |
| 右键菜单 | `SectionContextMenu.vue` | 自定义右键菜单，支持分割线和危险操作 |
| 跑马灯 | `SectionMarquee.vue` | 横向态势播报 + 纵向事件时间轴 |
| 时间选择器 | `SectionTimePicker.vue` | 日期/时间/范围选择 + 关键事件时间轴 |
| 表格 | `SectionTable.vue` | 兵力清单表格，支持排序、搜索、状态标签 |
| 甘特图 | `SectionGantt.vue` | 推演时序甘特图，展示4阶段作战行动 |
| 可折叠容器 | `SectionCollapsible.vue` | 手风琴面板 + 边框高亮折叠面板 |
| 可缩放容器 | `SectionScalable.vue` | 缩放滑块控制 + 态势图缩放查看 |
| 图标库 | `SectionIcons.vue` | 军事/状态/功能/情报四类图标 + Unicode参考 |
| 字体库 | `SectionFonts.vue` | 界面字体/数字显示字体/代码字体展示 |
| 表单 | `SectionForm.vue` | 推演参数配置完整表单（输入/选择/滑块/开关） |
| 悬浮标牌 | `SectionBadge.vue` | 目标信息标牌 + 地图迷你标注 |
| 提示牌 | `SectionTooltip.vue` | 悬浮/点击/内联三种提示方式 |

---

## 十一、Mars3D 三维地球

### 本地集成

Mars3D 和 Cesium 已从 CDN 迁移到本地集成，文件位于 `frontend/public/lib/`：

- `public/lib/cesium/` — Cesium 完整构建（JS/CSS/Workers/Assets）
- `public/lib/mars3d/` — Mars3D 核心（JS/CSS）

通过 `index.html` 中的 `<script>` 和 `<link>` 标签加载，无需额外 Vite 插件。

### 地球动态效果

`CesiumBackground` 组件包含以下动态元素：

| 效果 | 说明 |
|------|------|
| 地球自转 | 慢速自动旋转，环绕中东战区 |
| 军事标注点 | 12个关键目标点（航母/基地/导弹阵地/冲突区域） |
| 标签文字 | 关键目标的悬浮文字标注 |
| 脉冲波纹 | 敌方目标和冲突区域的脉冲动画圈 |
| 打击路线 | 3条虚线动画路线（导弹轨迹/补给线） |
| 范围圈 | 伊朗导弹覆盖范围（2000km）+ 铁穹防御范围 |

### 更新本地库文件

```bash
cd frontend
npm install mars3d mars3d-cesium
cp node_modules/mars3d/mars3d.js public/lib/mars3d/
cp node_modules/mars3d/mars3d.css public/lib/mars3d/
rm -rf public/lib/cesium/*
cp -r node_modules/mars3d-cesium/Build/Cesium/* public/lib/cesium/
```

---

## 十二、Playwright 测试

### 前置条件

```bash
cd frontend
npm install -D @playwright/test
npx playwright install chromium
```

### 运行测试

```bash
# 确保开发服务器运行
npm run dev

# 在另一个终端运行测试
npx playwright test

# 或使用 playwright-cli 交互式测试
npx playwright-cli open http://localhost:5173/components
```

### 测试覆盖

| 测试文件 | 覆盖内容 |
|---------|---------|
| `components.spec.ts` | 页面加载、导航跳转、按钮交互、表格搜索排序、表单输入提交、右键菜单、折叠面板 |
| `layout.spec.ts` | 路由跳转、登录页访问、404重定向 |

---

## 十三、更新日志

### 2026-05-15 — 代码审查与Bug修复

#### 前端修复

| 问题 | 文件 | 修复内容 |
|------|------|---------|
| `rotateHandler` 未声明导致运行时 ReferenceError | `CesiumBackground/index.vue` | 在作用域顶部声明变量 |
| 地球自转 `startRotation()` 从未被调用 | `CesiumBackground/index.vue` | 在 `onMounted` 末尾添加调用 |
| `startRotation` 中 `mars3d.EventType.clock` 不存在导致 try-catch 死代码 | `CesiumBackground/index.vue` | 简化为纯 RAF 动画循环 |
| ArcGIS 瓦片缺少 `WebMercatorTilingScheme` 导致渲染偏移 | `CesiumBackground/index.vue` | 添加 `tilingScheme: new Cesium.WebMercatorTilingScheme()` |
| Token 刷新无重试上限，可能无限循环 | `utils/request/index.ts` | 添加 `MAX_REFRESH_RETRIES = 1` 限制 |
| `ImportMetaEnvExt` 声明但未扩展 `ImportMeta`，`import.meta.env` 无类型提示 | `types/env/index.ts` | 添加 `declare module 'vue'` 扩展 `ImportMeta.env` |
| `styles/index.scss` 用 `@forward` 加载基础样式不会实际输出 CSS | `styles/index.scss` | 改为 `@use` 确保样式渲染 |
| 404 页面 `height: 100%` 无效（无父级高度上下文） | `views/error/NotFound.vue` | 改为 `height: 100vh` |

#### 后端修复

| 问题 | 文件 | 修复内容 |
|------|------|---------|
| `UserService.create()` 抛出原生 `Error` 而非 `HttpException`，绕过全局异常过滤器 | `user/user.service.ts` | 改为 `BadRequestException` |
| `UserService.update()` 用 `Object.assign` 可能覆盖 `passwordHash` 等敏感字段 | `user/user.service.ts` | 改为逐字段显式赋值 |
| `AuthService.generateTokens()` 不安全地 `bind` + `as any` 强转 | `auth/auth.service.ts` | 直接调用 `jwtService.sign()`，移除 `any` |
| `TransformInterceptor` 导入了未使用的 `Reflector` | `transform.interceptor.ts` | 移除未使用导入 |
| CORS 配置 `origin: '*'` 与 `credentials: true` 不兼容 | `main.ts` | 改为 `app.enableCors()` |
| WebSocket 网关 `handleMessage` 参数类型为 `any` | `websocket.gateway.ts` | 添加类型定义 `ClientData`，消息结构化 |

#### README 修正

| 问题 | 修正 |
|------|------|
| 所有后端路径引用 `server/` | 统一修正为 `backend/` |
| 布局描述引用不存在的 SideNav/ContentArea/BottomPanel | 重写为实际的 TopBar/LeftPanel/RightPanel/FloatingPanel |
| app Store 状态/方法描述与实际代码不符 | 更新为准确的属性和方法列表 |
