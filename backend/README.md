# V3 兵棋推演系统 — 后端

> NestJS + TypeORM + PostgreSQL 后端服务，为兵棋推演系统提供 API 和 WebSocket 支持。

## 快速启动

```bash
# 安装依赖
npm install

# 配置环境变量
cp .env.example .env
# 编辑 .env 设置数据库连接信息

# 开发模式启动
npm run start:dev
```

后端启动在 `http://localhost:3000`。

## 环境变量

| 变量 | 默认值 | 说明 |
|------|--------|------|
| `DB_HOST` | localhost | PostgreSQL 主机 |
| `DB_PORT` | 5432 | PostgreSQL 端口 |
| `DB_USERNAME` | postgres | 数据库用户名 |
| `DB_PASSWORD` | 123456 | 数据库密码 |
| `DB_DATABASE` | v3 | 数据库名 |
| `JWT_SECRET` | v3-jwt-secret-key | JWT 密钥 |
| `JWT_EXPIRES_IN` | 2h | Token 过期时间 |
| `APP_PORT` | 3000 | 服务端口 |

## 默认账号

- 用户名: `admin`
- 密码: `admin123`

## 项目结构

```
src/
├── main.ts                    # 应用入口
├── app.module.ts              # 根模块
├── config/                    # 配置（数据库/JWT）
├── common/                    # 通用层（过滤器/拦截器/守卫/管道）
├── database/                  # 数据库（实体/迁移/种子）
├── modules/                   # 业务模块
│   ├── auth/                  # 认证（登录/刷新Token/获取用户信息）
│   └── user/                  # 用户管理 CRUD
└── websocket/                 # WebSocket 网关
```

## API 接口

| 方法 | 路径 | 认证 | 说明 |
|------|------|------|------|
| POST | `/api/auth/login` | 否 | 登录 |
| POST | `/api/auth/refresh` | 否 | 刷新 Token |
| POST | `/api/auth/userinfo` | JWT | 获取用户信息 |
| GET | `/api/user` | JWT | 用户列表 |
| POST | `/api/user` | JWT | 创建用户 |
| PUT | `/api/user/:id` | JWT | 更新用户 |
| DELETE | `/api/user/:id` | JWT | 删除用户 |
