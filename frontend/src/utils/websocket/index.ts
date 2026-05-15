// ============================================
// WebSocket 封装 — 支持心跳/重连/消息分发
// ============================================

export interface WebSocketOptions {
  /** WebSocket 服务地址 */
  url: string
  /** 自动重连（默认 true） */
  reconnect?: boolean
  /** 重连间隔毫秒（默认 3000） */
  reconnectInterval?: number
  /** 最大重连次数（默认 5） */
  reconnectMax?: number
  /** 心跳间隔毫秒（默认 30000），设 0 关闭心跳 */
  heartbeatInterval?: number
  /** 连接成功回调 */
  onOpen?: (event: Event) => void
  /** 收到消息回调 */
  onMessage?: (data: unknown) => void
  /** 连接关闭回调 */
  onClose?: (event: CloseEvent) => void
  /** 连接错误回调 */
  onError?: (error: Event) => void
}

export class WebSocketClient {
  private ws: WebSocket | null = null
  private options: Required<Pick<WebSocketOptions, 'reconnect' | 'reconnectInterval' | 'reconnectMax' | 'heartbeatInterval'>> & Omit<WebSocketOptions, 'reconnect' | 'reconnectInterval' | 'reconnectMax' | 'heartbeatInterval'>
  private reconnectCount = 0
  private heartbeatTimer: ReturnType<typeof setInterval> | null = null
  private reconnectTimer: ReturnType<typeof setTimeout> | null = null
  private isManualClose = false
  private messageHandlers: Map<string, Array<(data: unknown) => void>> = new Map()

  constructor(options: WebSocketOptions) {
    this.options = {
      reconnect: true,
      reconnectInterval: 3000,
      reconnectMax: 5,
      heartbeatInterval: 30000,
      ...options,
    }
  }

  /** 建立连接 */
  connect(): void {
    if (this.ws?.readyState === WebSocket.OPEN) return

    this.isManualClose = false
    this.ws = new WebSocket(this.options.url)

    this.ws.onopen = (event) => {
      this.reconnectCount = 0
      this.startHeartbeat()
      this.options.onOpen?.(event)
    }

    this.ws.onmessage = (event) => {
      try {
        const parsed = JSON.parse(event.data)

        // 心跳响应，跳过业务处理
        if (parsed.type === 'pong') return

        // 全局消息回调
        this.options.onMessage?.(parsed)

        // 按类型分发消息
        const type = parsed.type as string
        const handlers = this.messageHandlers.get(type)
        if (handlers) {
          handlers.forEach((handler) => handler(parsed.data ?? parsed))
        }
      } catch {
        this.options.onMessage?.(event.data)
      }
    }

    this.ws.onclose = (event) => {
      this.stopHeartbeat()
      this.options.onClose?.(event)

      if (!this.isManualClose && this.options.reconnect) {
        this.tryReconnect()
      }
    }

    this.ws.onerror = (error) => {
      this.options.onError?.(error)
    }
  }

  /** 发送消息 */
  send(data: unknown): void {
    if (this.ws?.readyState === WebSocket.OPEN) {
      const payload = typeof data === 'string' ? data : JSON.stringify(data)
      this.ws.send(payload)
    }
  }

  /** 注册消息类型监听 */
  on(type: string, handler: (data: unknown) => void): void {
    const handlers = this.messageHandlers.get(type) || []
    handlers.push(handler)
    this.messageHandlers.set(type, handlers)
  }

  /** 移除消息类型监听 */
  off(type: string, handler?: (data: unknown) => void): void {
    if (!handler) {
      this.messageHandlers.delete(type)
      return
    }
    const handlers = this.messageHandlers.get(type)
    if (handlers) {
      const idx = handlers.indexOf(handler)
      if (idx > -1) handlers.splice(idx, 1)
    }
  }

  /** 关闭连接 */
  close(): void {
    this.isManualClose = true
    this.stopHeartbeat()
    this.clearReconnectTimer()
    this.ws?.close()
    this.ws = null
  }

  /** 获取当前连接状态 */
  get readyState(): number {
    return this.ws?.readyState ?? WebSocket.CLOSED
  }

  /** 是否已连接 */
  get isConnected(): boolean {
    return this.ws?.readyState === WebSocket.OPEN
  }

  // -------- 内部方法 --------

  private startHeartbeat(): void {
    if (this.options.heartbeatInterval <= 0) return
    this.stopHeartbeat()
    this.heartbeatTimer = setInterval(() => {
      this.send({ type: 'ping', timestamp: Date.now() })
    }, this.options.heartbeatInterval)
  }

  private stopHeartbeat(): void {
    if (this.heartbeatTimer) {
      clearInterval(this.heartbeatTimer)
      this.heartbeatTimer = null
    }
  }

  private tryReconnect(): void {
    if (this.reconnectCount >= this.options.reconnectMax) return
    this.clearReconnectTimer()
    this.reconnectTimer = setTimeout(() => {
      this.reconnectCount++
      this.connect()
    }, this.options.reconnectInterval)
  }

  private clearReconnectTimer(): void {
    if (this.reconnectTimer) {
      clearTimeout(this.reconnectTimer)
      this.reconnectTimer = null
    }
  }
}

/** 创建 WebSocket 客户端实例 */
export function createWebSocket(options: WebSocketOptions): WebSocketClient {
  return new WebSocketClient(options)
}
