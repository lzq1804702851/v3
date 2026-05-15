// ============================================
// WebSocket Composable
// ============================================

import { ref, onUnmounted } from 'vue'
import { createWebSocket, type WebSocketClient } from '@/utils/websocket'

export function useWebSocket() {
  let client: WebSocketClient | null = null
  const connected = ref(false)

  /** 连接 WebSocket */
  function connect(url?: string) {
    const wsUrl = url || import.meta.env.VITE_APP_WS_URL
    client = createWebSocket({
      url: wsUrl,
      onOpen: () => {
        connected.value = true
      },
      onClose: () => {
        connected.value = false
      },
      onError: () => {
        connected.value = false
      },
    })
    client.connect()
  }

  /** 发送消息 */
  function send(data: unknown) {
    client?.send(data)
  }

  /** 监听消息类型 */
  function on(type: string, handler: (data: unknown) => void) {
    client?.on(type, handler)
  }

  /** 取消监听 */
  function off(type: string, handler?: (data: unknown) => void) {
    client?.off(type, handler)
  }

  /** 断开连接 */
  function disconnect() {
    client?.close()
    client = null
    connected.value = false
  }

  onUnmounted(() => {
    disconnect()
  })

  return {
    connected,
    connect,
    send,
    on,
    off,
    disconnect,
  }
}
